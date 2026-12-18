// Batch 2 levels and ranges: event finder and evaluator (browser JavaScript).
// Protocol: tests/batch2_levels_protocol.md. Needs window.__B1.util (from batch1_zone_entry_code.js).
// Input bars: B2.H (1H), B2.F (4H), B2.D (daily), each an array of {t,o,h,l,c} (t = open time, UTC seconds).
// No orders are placed. Raw bars are not saved to the repo.
(function () {
  const B2 = (window.__B2 = window.__B2 || {});
  const U = window.__B1.util; const HR = 3600;
  function rng(seed) { let a = seed >>> 0; return function () { a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const sessOf = (t) => { const p = U.uk(t); const h = p.h; return h < 7 ? 'A' : h >= 8 && h < 12 ? 'L' : h >= 13 && h < 17 ? 'N' : 'off'; };
  const costOf = (t) => (sessOf(t) === 'A' ? 0.8 : 0.6);

  // trading-day aggregates from 1H bars, and ADR (mean of the previous 14 completed days with >= 12 bars)
  function days(H) { const m = new Map(), list = [];
    for (let i = 0; i < H.length; i++) { const k = U.tdKey(H[i].t); let d = m.get(k);
      if (!d) { d = { k, i0: i, i1: i, o: H[i].o, h: H[i].h, l: H[i].l, n: 0 }; m.set(k, d); list.push(d); }
      d.i1 = i; d.h = Math.max(d.h, H[i].h); d.l = Math.min(d.l, H[i].l); d.c = H[i].c; d.n++; }
    for (let j = 0; j < list.length; j++) { const prev = []; for (let q = j - 1; q >= 0 && prev.length < 14; q--) if (list[q].n >= 12) prev.push(list[q].h - list[q].l);
      list[j].adr = prev.length >= 10 ? prev.reduce((a, b) => a + b, 0) / prev.length : NaN; list[j].j = j; }
    return { m, list }; }

  // first-passage resolution on bars from index i while bar.t < tEnd. Returns 1 (T first), 0 (S first), null (unresolved).
  // Amendment A1: no time horizon for the probability analysis (resolve until a barrier is hit or the data end);
  // a same-bar tie counts as 0.5. tEnd is ignored unless B2.useHorizon is set.
  function resolve(B, i, tEnd, P, T, S) { const up = T > P; const lim = B2.useHorizon ? tEnd : Infinity;
    for (; i < B.length && B[i].t < lim; i++) { const b = B[i];
      const hT = up ? b.h >= T : b.l <= T, hS = up ? b.l <= S : b.h >= S;
      if (hS && hT) return 0.5; if (hS) return 0; if (hT) return 1; }
    return null; }
  function p0(P, T, S) { return Math.abs(P - S) / (Math.abs(P - T) + Math.abs(P - S)); }
  // trade: dir +1/-1, entry, stop, target, from bar i, horizon tEnd. R = (pnl - cost) / (risk + cost)
  function trade(B, i, tEnd, dir, E, S, T, cost) { const risk = (E - S) * dir; if (!(risk > 0)) return null; let px = E;
    for (; i < B.length && B[i].t < tEnd; i++) { const b = B[i];
      if (dir > 0 ? b.l <= S : b.h >= S) return (-risk - cost) / (risk + cost);
      if (dir > 0 ? b.h >= T : b.l <= T) return ((T - E) * dir - cost) / (risk + cost); px = b.c; }
    return ((px - E) * dir - cost) / (risk + cost); }

  // ---------- M09 (a) previous day and (b) Asia range ----------
  function m09(H, D, kind) { const out = [];
    for (let j = 1; j < D.list.length; j++) { const d = D.list[j], pd = D.list[j - 1]; const adr = d.adr; if (!(adr > 0) || pd.n < 12) continue;
      let hi, lo, a, b;
      if (kind === 'a') { hi = pd.h; lo = pd.l; a = d.i0; b = d.i1; }
      else { // Asia 00:00-07:00 UK of the UK calendar date of this trading day's London session
        hi = -1e9; lo = 1e9; a = -1; b = -1;
        for (let i = d.i0; i <= d.i1; i++) { const p = U.uk(H[i].t); if (p.h < 7) { hi = Math.max(hi, H[i].h); lo = Math.min(lo, H[i].l); }
          if (p.h >= 8 && p.h < 17) { if (a < 0) a = i; b = i; } }
        if (a < 0 || hi < lo) continue; }
      const mid = (hi + lo) / 2; let brk = -1, dir = 0;
      for (let i = a; i <= b; i++) { const up = H[i].h > hi, dn = H[i].l < lo; if (up && dn) { brk = -2; break; } if (up || dn) { brk = i; dir = up ? 1 : -1; break; } }
      if (brk < 0) continue;
      let ext = dir > 0 ? -1e9 : 1e9, rc = -1;
      for (let i = brk; i <= Math.min(H.length - 1, brk + 3); i++) { const x = H[i];
        if (dir > 0 ? x.l < lo : x.h > hi) { rc = -2; break; }
        ext = dir > 0 ? Math.max(ext, x.h) : Math.min(ext, x.l);
        if (dir > 0 ? x.c < hi : x.c > lo) { rc = i; break; } }
      if (rc < 0) continue;
      const P = H[rc].c, S = ext, tEnd = H[rc].t + HR + 24 * HR, fade = -dir;
      const ev = { q: 'M09' + kind, day: d.k, t: H[rc].t, s: sessOf(H[rc].t), side: fade, adr };
      for (const [nm, T] of [['mid', mid], ['opp', dir > 0 ? lo : hi]]) {
        if ((T - P) * fade <= 0) { ev[nm] = 'skip'; continue; }
        ev[nm] = resolve(H, rc + 1, tEnd, P, T, S); ev[nm + 'p0'] = p0(P, T, S); }
      let st = S + dir * 0.02 * adr; if (Math.abs(P - st) < 0.10 * adr) st = P + dir * 0.10 * adr;
      const cost = costOf(H[rc].t);
      if ((mid - P) * fade > 0) ev.trMid = trade(H, rc + 1, tEnd, fade, P, st, mid, cost);
      ev.tr2R = trade(H, rc + 1, tEnd, fade, P, st, P + fade * 2 * Math.abs(P - st), cost);
      out.push(ev); }
    return out; }

  // ---------- M09 (c) previous week on daily bars ----------
  function m09c(Dy) { const out = []; const wk = (t) => Math.floor((U.tdKey(t + 6 * HR) + 3) / 7);
    const W = new Map(), order = [];
    for (let i = 0; i < Dy.length; i++) { const k = wk(Dy[i].t); let w = W.get(k); if (!w) { w = { k, i0: i, i1: i, h: Dy[i].h, l: Dy[i].l }; W.set(k, w); order.push(w); } w.i1 = i; w.h = Math.max(w.h, Dy[i].h); w.l = Math.min(w.l, Dy[i].l); }
    for (let x = 1; x < order.length; x++) { const w = order[x], pw = order[x - 1]; const hi = pw.h, lo = pw.l, mid = (hi + lo) / 2;
      const i0 = w.i0; if (i0 < 15) continue; let adr = 0; for (let q = i0 - 14; q < i0; q++) adr += Dy[q].h - Dy[q].l; adr /= 14;
      let brk = -1, dir = 0; for (let i = w.i0; i <= w.i1; i++) { const up = Dy[i].h > hi, dn = Dy[i].l < lo; if (up && dn) { brk = -2; break; } if (up || dn) { brk = i; dir = up ? 1 : -1; break; } }
      if (brk < 0) continue; let ext = dir > 0 ? -1e9 : 1e9, rc = -1;
      for (let i = brk; i <= Math.min(Dy.length - 1, brk + 1); i++) { const b = Dy[i]; if (dir > 0 ? b.l < lo : b.h > hi) { rc = -2; break; }
        ext = dir > 0 ? Math.max(ext, b.h) : Math.min(ext, b.l); if (dir > 0 ? b.c < hi : b.c > lo) { rc = i; break; } }
      if (rc < 0) continue; const P = Dy[rc].c, fade = -dir, ev = { q: 'M09c', day: U.tdKey(Dy[rc].t + 6 * HR), t: Dy[rc].t, s: 'D', side: fade, adr };
      const tEnd = Dy[Math.min(Dy.length - 1, rc + 5)].t + 1;
      for (const [nm, T] of [['mid', mid], ['opp', dir > 0 ? lo : hi]]) { if ((T - P) * fade <= 0) { ev[nm] = 'skip'; continue; }
        ev[nm] = resolve(Dy, rc + 1, tEnd, P, T, ext); ev[nm + 'p0'] = p0(P, T, ext); }
      let st = ext + dir * 0.02 * adr; if (Math.abs(P - st) < 0.10 * adr) st = P + dir * 0.10 * adr;
      if ((mid - P) * fade > 0) ev.trMid = trade(Dy, rc + 1, tEnd, fade, P, st, mid, 0.6);
      out.push(ev); }
    return out; }

  // ---------- Z6 clustered vs single 1H swing levels ----------
  function z6(H, D) { const out = []; const piv = [];
    for (let i = 3; i < H.length - 3; i++) { let isH = true, isL = true;
      for (let j = i - 3; j <= i + 3; j++) { if (j === i) continue; if (H[j].h >= H[i].h) isH = false; if (H[j].l <= H[i].l) isL = false; }
      if (isH) piv.push({ i, dir: 1, px: H[i].h }); if (isL) piv.push({ i, dir: -1, px: H[i].l }); }
    for (let n = 0; n < piv.length; n++) { const p = piv[n]; const d = D.m.get(U.tdKey(H[p.i].t)); if (!d || !(d.adr > 0)) continue; const adr = d.adr;
      const mem = [p];
      for (let m = n - 1; m >= 0; m--) { const q = piv[m]; if (H[p.i].t - H[q.i].t > 26 * HR) break; if (q.dir !== p.dir) continue;
        if (Math.abs(q.px - p.px) <= 0.03 * adr) mem.push(q); }
      const level = p.dir > 0 ? Math.max(...mem.map((x) => x.px)) : Math.min(...mem.map((x) => x.px));
      const first = Math.min(...mem.map((x) => x.i)); let closed = false;
      for (let i = first; i <= p.i + 3; i++) if (p.dir > 0 ? H[i].c > level : H[i].c < level) { closed = true; break; }
      if (closed) continue;
      let ev = -1; for (let i = p.i + 4; i < H.length && H[i].t < H[p.i].t + 26 * HR + 4 * HR + 72 * HR; i++) if (p.dir > 0 ? H[i].h >= level - 0.03 * adr : H[i].l <= level + 0.03 * adr) { ev = i; break; }
      if (ev < 0) continue; const tEnd = H[ev].t + 24 * HR; let res = 'neither';
      if (p.dir > 0 ? H[ev].c >= level + 0.05 * adr : H[ev].c <= level - 0.05 * adr) res = 'break';
      else for (let i = ev + 1; i < H.length && H[i].t < tEnd; i++) { const b = H[i];
        if (p.dir > 0 ? b.l <= level - 0.30 * adr : b.h >= level + 0.30 * adr) { res = 'reject'; break; }
        if (p.dir > 0 ? b.c >= level + 0.05 * adr : b.c <= level - 0.05 * adr) { res = 'break'; break; } }
      out.push({ q: 'Z6', day: U.tdKey(H[ev].t), t: H[ev].t, s: sessOf(H[ev].t), side: p.dir, adr, touches: mem.length, res }); }
    return out; }

  // ---------- Z8 retests after a 4H BOS ----------
  function z8(H, F, D, seed) { const out = [], R = rng(seed || 8); const bos = []; let sh = null, sl = null;
    for (let j = 6; j < F.length; j++) { const p = j - 3; let isH = true, isL = true;
      for (let q = p - 3; q <= p + 3; q++) { if (q === p) continue; if (F[q].h >= F[p].h) isH = false; if (F[q].l <= F[p].l) isL = false; }
      if (isH) sh = F[p].h; if (isL) sl = F[p].l;
      if (sh !== null && F[j].c > sh) { bos.push({ t: F[j].t + 4 * HR, dir: 1, level: sh }); sh = null; }
      else if (sl !== null && F[j].c < sl) { bos.push({ t: F[j].t + 4 * HR, dir: -1, level: sl }); sl = null; } }
    for (let b = 0; b < bos.length; b++) { const B = bos[b]; const d0 = D.m.get(U.tdKey(B.t)); if (!d0 || !(d0.adr > 0)) continue;
      let tStop = B.t + 14 * 24 * HR; for (let c = b + 1; c < bos.length; c++) if (bos[c].dir !== B.dir) { tStop = Math.min(tStop, bos[c].t); break; }
      const k0 = U.tdKey(B.t); let i = H.findIndex ? null : null; // placeholder
      let lo = 0, hi = H.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (H[m].t >= B.t) hi = m; else lo = m + 1; } i = lo;
      let k = 0, armed = true;
      for (; i < H.length && H[i].t < tStop && U.tdKey(H[i].t) - k0 <= 10; i++) { const x = H[i]; const dd = D.m.get(U.tdKey(x.t)); const adr = dd && dd.adr > 0 ? dd.adr : d0.adr;
        if (!armed) { if (B.dir > 0 ? x.h >= B.level + 0.15 * adr : x.l <= B.level - 0.15 * adr) armed = true; else continue; }
        if (B.dir > 0 ? x.l <= B.level + 0.03 * adr : x.h >= B.level - 0.03 * adr) { k++; armed = false;
          const P = x.c, T = B.level + B.dir * 0.30 * adr, S = B.level - B.dir * 0.10 * adr, tEnd = x.t + HR + 48 * HR;
          let hit, pp; if ((P - S) * B.dir <= 0) { hit = 0; pp = 0; } else if ((P - T) * B.dir >= 0) { hit = 1; pp = 1; } else { hit = resolve(H, i + 1, tEnd, P, T, S); pp = p0(P, T, S); }
          const ev = { q: 'Z8', day: U.tdKey(x.t), t: x.t, s: sessOf(x.t), side: B.dir, adr, k, hit, p0: pp };
          if ((P - B.level) * B.dir > 0) { let st = B.level - B.dir * 0.10 * adr; if (Math.abs(P - st) < 0.10 * adr) st = P - B.dir * 0.10 * adr;
            const rk = Math.abs(P - st), cost = costOf(x.t); ev.tr = trade(H, i + 1, tEnd, B.dir, P, st, P + B.dir * 2 * rk, cost);
            const rnd = []; for (let r = 0; r < 5; r++) { const span = []; let a2 = i; // random 1H close in the same BOS window
              const iA = lo, iB = Math.min(H.length - 2, i + 240); const jj = iA + Math.floor(R() * Math.max(1, iB - iA)); const y = H[jj]; if (!y || y.t >= tStop) continue;
              rnd.push(trade(H, jj + 1, y.t + HR + 48 * HR, B.dir, y.c, y.c - B.dir * rk, y.c + B.dir * 2 * rk, costOf(y.t))); }
            ev.rnd = rnd.filter((v) => v !== null); }
          out.push(ev); } } }
    return out; }

  // ---------- M21 move of k x ADR from the trading-day open ----------
  function m21(H, D, kk) { const out = [];
    for (const d of D.list) { if (!(d.adr > 0) || d.n < 12) continue; const o = d.o, adr = d.adr; let ev = -1, dir = 0;
      for (let i = d.i0; i <= d.i1; i++) { const up = H[i].h >= o + kk * adr, dn = H[i].l <= o - kk * adr; if (up && dn) { ev = -2; break; } if (up || dn) { ev = i; dir = up ? 1 : -1; break; } }
      if (ev < 0) continue; const L = o + dir * kk * adr, T = L - dir * 0.30 * adr, S = L + dir * 0.30 * adr, tEnd = H[d.i1].t + HR;
      // Amendment A1: reference = close of the bar that first reached the level (Markov from the close; touches inside that bar are ignored)
      const P = H[ev].c; let hit, pp;
      if ((P - S) * dir >= 0) { hit = 0; pp = 0; } else if ((P - T) * dir <= 0) { hit = 1; pp = 1; } else { hit = resolve(H, ev + 1, tEnd, P, T, S); pp = p0(P, T, S); }
      const cost = costOf(H[ev].t); let tr = null;
      if ((P - S) * dir < 0 && (P - T) * dir > 0) { B2.useHorizon = true; const rk = Math.abs(S - P); tr = trade(H, ev + 1, tEnd, -dir, P, S, T, cost); B2.useHorizon = false; }
      out.push({ q: 'M21_' + kk, day: d.k, t: H[ev].t, s: sessOf(H[ev].t), side: -dir, adr, hit, p0: pp, tr }); }
    return out; }

  B2.days = days; B2.m09 = m09; B2.m09c = m09c; B2.z6 = z6; B2.z8 = z8; B2.m21 = m21; B2.rng = rng;
  // ---------- statistics ----------
  B2.excess = function (items, reps, seed) { // items: {day, hit(0/1), p0}
    const R = rng(seed || 5); const by = new Map(); for (const it of items) { const a = by.get(it.day) || []; a.push(it); by.set(it.day, a); }
    const ds = [...by.values()]; const n = items.length; if (!n) return { n: 0 };
    const obs = items.reduce((s, x) => s + x.hit, 0) / n, e0 = items.reduce((s, x) => s + x.p0, 0) / n; const v = [];
    for (let r = 0; r < (reps || 10000); r++) { let h = 0, p = 0, k = 0; for (let i = 0; i < ds.length; i++) { const a = ds[Math.floor(R() * ds.length)]; for (const x of a) { h += x.hit; p += x.p0; k++; } } v.push(h / k - p / k); }
    v.sort((a, b) => a - b); const le = v.filter((x) => x <= 0).length / v.length, ge = v.filter((x) => x >= 0).length / v.length;
    return { n, hit: +obs.toFixed(3), p0: +e0.toFixed(3), ex: +(obs - e0).toFixed(3), ci: [+v[Math.floor(0.05 * v.length)].toFixed(3), +v[Math.floor(0.95 * v.length)].toFixed(3)], p: +Math.min(1, 2 * Math.min(le, ge)).toFixed(4) }; };
  B2.diff = function (A, B, f, reps, seed) { // difference of means, day-block bootstrap over the union of days
    const R = rng(seed || 6); const by = new Map(); const add = (x, s) => { const d = by.get(x.day) || { a: [], b: [] }; d[s].push(f(x)); by.set(x.day, d); };
    A.forEach((x) => add(x, 'a')); B.forEach((x) => add(x, 'b')); const ds = [...by.values()]; const v = [];
    const ma = A.reduce((s, x) => s + f(x), 0) / A.length, mb = B.reduce((s, x) => s + f(x), 0) / B.length;
    for (let r = 0; r < (reps || 10000); r++) { let sa = 0, na = 0, sb = 0, nb = 0; for (let i = 0; i < ds.length; i++) { const d = ds[Math.floor(R() * ds.length)]; for (const y of d.a) { sa += y; na++; } for (const y of d.b) { sb += y; nb++; } } v.push((na ? sa / na : 0) - (nb ? sb / nb : 0)); }
    v.sort((a, b) => a - b); const le = v.filter((x) => x <= 0).length / v.length, ge = v.filter((x) => x >= 0).length / v.length;
    return { na: A.length, nb: B.length, a: +ma.toFixed(3), b: +mb.toFixed(3), d: +(ma - mb).toFixed(3), ci: [+v[Math.floor(0.05 * v.length)].toFixed(3), +v[Math.floor(0.95 * v.length)].toFixed(3)], p: +Math.min(1, 2 * Math.min(le, ge)).toFixed(4) }; };
  B2.tstats = function (R) { R = R.filter((x) => x !== null && x !== undefined); const n = R.length; if (!n) return { n: 0 }; const w = R.filter((x) => x > 0).length;
    return { n, win: +(w / n).toFixed(3), exp: +(R.reduce((a, b) => a + b, 0) / n).toFixed(3) }; };
})();
