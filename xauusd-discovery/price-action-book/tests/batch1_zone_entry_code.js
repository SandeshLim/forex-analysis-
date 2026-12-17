// Batch 1 zone-entry refinements: generator and evaluator (browser JavaScript).
// Protocol: tests/batch1_zone_entry_protocol.md (amendments A1, A2).
// It runs inside the TradingView chart tab, on bar arrays loaded from the chart.
// It never places orders. Raw bars stay in the browser and are not saved to the repo.
// Bars: {t,o,h,l,c}, where t is the bar's open time (UTC seconds).
(function () {
  const B1 = (window.__B1 = window.__B1 || {});
  const DAY = 86400;

  // ---------- time helpers ----------
  function lastSun(y, m) { const d = new Date(Date.UTC(y, m + 1, 0)); return d.getUTCDate() - d.getUTCDay(); }
  function ukOff(t) { const y = new Date(t * 1000).getUTCFullYear();
    const s = Date.UTC(y, 2, lastSun(y, 2), 1) / 1000, e = Date.UTC(y, 9, lastSun(y, 9), 1) / 1000;
    return t >= s && t < e ? 3600 : 0; }
  function nthSun(y, m, n) { const wd = new Date(Date.UTC(y, m, 1)).getUTCDay(); return 1 + ((7 - wd) % 7) + 7 * (n - 1); }
  function nyOff(t) { const y = new Date(t * 1000).getUTCFullYear();
    const s = Date.UTC(y, 2, nthSun(y, 2, 2), 7) / 1000, e = Date.UTC(y, 10, nthSun(y, 10, 1), 6) / 1000;
    return t >= s && t < e ? -4 * 3600 : -5 * 3600; }
  function uk(t) { const d = new Date((t + ukOff(t)) * 1000);
    return { y: d.getUTCFullYear(), mo: d.getUTCMonth(), d: d.getUTCDate(), h: d.getUTCHours(), mi: d.getUTCMinutes(), wd: d.getUTCDay() }; }
  function ukUtc(y, mo, d, h, mi) { const g = Date.UTC(y, mo, d, h, mi) / 1000; return g - ukOff(g - 3600); }
  function tdKey(t) { return Math.floor((t + nyOff(t) + 7 * 3600) / DAY); } // a trading day ends 17:00 New York time
  B1.util = { ukOff, nyOff, uk, ukUtc, tdKey };

  // ---------- array helpers ----------
  function lastClosed(bars, tf, cut) { // index of the last bar whose close time is <= cut
    let lo = 0, hi = bars.length - 1, ans = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (bars[m].t + tf <= cut) { ans = m; lo = m + 1; } else hi = m - 1; }
    return ans; }
  function firstAtOrAfter(bars, t) { let lo = 0, hi = bars.length - 1, ans = bars.length;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (bars[m].t >= t) { ans = m; hi = m - 1; } else lo = m + 1; }
    return ans; }
  function atr(bars, i, n) { let s = 0, k = 0; for (let j = Math.max(1, i - n + 1); j <= i; j++) {
      const b = bars[j], p = bars[j - 1].c; s += Math.max(b.h - b.l, Math.abs(b.h - p), Math.abs(b.l - p)); k++; }
    return k ? s / k : NaN; }
  function rng(seed) { let a = seed >>> 0; return function () { a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  B1.rng = rng; B1.lastClosed = lastClosed; B1.firstAtOrAfter = firstAtOrAfter;

  // ---------- context at a cut ----------
  function adrAt(cut) { const H = B1.bars['60']; const i1 = lastClosed(H, 3600, cut); const cur = tdKey(cut);
    const days = new Map();
    for (let i = i1; i >= 0 && days.size <= 16; i--) { const k = tdKey(H[i].t); if (k === cur) continue;
      const d = days.get(k) || { h: -1e9, l: 1e9, n: 0 }; d.h = Math.max(d.h, H[i].h); d.l = Math.min(d.l, H[i].l); d.n++; days.set(k, d); }
    const arr = [...days.entries()].filter(([, d]) => d.n >= 12).sort((a, b) => b[0] - a[0]).slice(0, 14);
    return arr.length < 10 ? NaN : arr.reduce((s, [, d]) => s + d.h - d.l, 0) / arr.length; }
  B1.adrAt = adrAt;

  function pivots(bars, i0, i1, k) { const out = [];
    for (let i = Math.max(i0, k); i <= i1 - k; i++) { let isH = true, isL = true;
      for (let j = i - k; j <= i + k; j++) { if (j === i) continue; if (bars[j].h >= bars[i].h) isH = false; if (bars[j].l <= bars[i].l) isL = false; }
      if (isH) out.push({ i, type: 'H' }); if (isL) out.push({ i, type: 'L' }); }
    return out; }

  function trend4H(cut) { const F = B1.bars['240']; const i1 = lastClosed(F, 14400, cut); const i0 = Math.max(0, i1 - 400);
    let sh = null, sl = null, tr = 0;
    for (let j = i0 + 3; j <= i1; j++) { const p = j - 3; let isH = true, isL = true;
      for (let q = p - 3; q <= p + 3; q++) { if (q === p || q < 0) continue; if (F[q].h >= F[p].h) isH = false; if (F[q].l <= F[p].l) isL = false; }
      if (p >= 3) { if (isH) sh = F[p].h; if (isL) sl = F[p].l; }
      if (sh !== null && F[j].c > sh) { tr = 1; sh = null; } else if (sl !== null && F[j].c < sl) { tr = -1; sl = null; } }
    return tr; }

  function bases(bars, i0, i1, tfName, w, adr) { const out = [];
    for (let d = i0 + 2; d <= i1; d++) { const A = atr(bars, d - 1, 14); if (!(A > 0)) continue; const D = bars[d];
      for (let L = 6; L >= 2; L--) { const s = d - L; if (s < i0) continue; let mh = -1e9, ml = 1e9, ok = true, bt = -1e9, bb = 1e9;
        for (let j = s; j < d; j++) { const b = bars[j]; mh = Math.max(mh, b.h); ml = Math.min(ml, b.l);
          if (Math.abs(b.c - b.o) > 0.8 * A) { ok = false; break; } bt = Math.max(bt, Math.max(b.o, b.c)); bb = Math.min(bb, Math.min(b.o, b.c)); }
        if (!ok || mh - ml > 1.2 * A) continue; if (Math.abs(D.c - D.o) <= 0.8 * A) continue;
        let z = null; if (D.c > mh) z = { lo: ml, hi: bt, kind: 'D' }; else if (D.c < ml) z = { lo: bb, hi: mh, kind: 'S' };
        if (!z) continue;
        let touches = 0, outside = true, broken = false;
        for (let j = d + 1; j <= i1; j++) { const b = bars[j];
          if (z.kind === 'D') { if (b.c < z.lo) broken = true; const inn = b.l <= z.hi; if (!broken && inn && outside) touches++; outside = !inn; }
          else { if (b.c > z.hi) broken = true; const inn = b.h >= z.lo; if (!broken && inn && outside) touches++; outside = !inn; } }
        out.push({ lo: z.lo, hi: z.hi, w: touches >= 2 ? 0 : w, src: tfName + ' base', t: bars[s].t }); break; } }
    return out; }

  function sessionOf(t) { const p = uk(t); const h = p.h + p.mi / 60;
    if (h >= 0 && h < 7) return 'A'; if (h >= 8 && h < 12) return 'L'; if (h >= 13 && h < 17) return 'N'; return null; }

  function zonesAt(cut) {
    const adr = adrAt(cut); if (!(adr > 0)) return null;
    const M = B1.bars['15'], H = B1.bars['60'], F = B1.bars['240'];
    const m1 = lastClosed(M, 900, cut), h1 = lastClosed(H, 3600, cut), f1 = lastClosed(F, 14400, cut);
    if (m1 < 300) return null;
    const price = M[m1].c, atr15 = atr(M, m1, 14), src = [];
    const swing = (bars, i0, i1, w, name) => { for (const p of pivots(bars, i0, i1, 3)) { const b = bars[p.i];
        if (p.type === 'H') src.push({ lo: Math.max(Math.max(b.o, b.c), b.h - 0.03 * adr), hi: b.h, w, src: name, t: b.t });
        else src.push({ lo: b.l, hi: Math.min(Math.min(b.o, b.c), b.l + 0.03 * adr), w, src: name, t: b.t }); } };
    swing(F, Math.max(0, f1 - 6 * 30), f1, 3, '4H swing');
    swing(H, Math.max(0, h1 - 24 * 10), h1, 2, '1H swing');
    src.push(...bases(H, Math.max(0, h1 - 24 * 10), h1, '1H', 2, adr));
    src.push(...bases(M, Math.max(0, m1 - 96 * 3), m1, '15m', 1, adr));
    // session extremes of the last 3 trading days (completed sessions only)
    const curK = tdKey(cut), sess = new Map();
    for (let i = m1; i >= 0; i--) { const k = tdKey(M[i].t); if (curK - k > 2) break; const s = sessionOf(M[i].t); if (!s) continue;
      const key = k + s; const v = sess.get(key) || { h: -1e9, l: 1e9, end: 0 }; v.h = Math.max(v.h, M[i].h); v.l = Math.min(v.l, M[i].l); v.end = Math.max(v.end, M[i].t + 900); sess.set(key, v); }
    for (const [key, v] of sess) {       src.push({ lo: v.h - 0.005 * adr, hi: v.h + 0.005 * adr, w: 1, src: 'session H', t: v.end });
      src.push({ lo: v.l - 0.005 * adr, hi: v.l + 0.005 * adr, w: 1, src: 'session L', t: v.end }); }
    for (let r = Math.ceil((price - 0.45 * adr) / 50) * 50; r <= price + 0.45 * adr; r += 50) src.push({ lo: r - 0.005 * adr, hi: r + 0.005 * adr, w: 1, src: 'round', t: 0 });
    const S = src.filter((s) => s.w > 0 && s.hi >= price - 0.45 * adr && s.lo <= price + 0.45 * adr).sort((a, b) => a.lo - b.lo);
    const Z = []; let cur = null;
    for (const s of S) { if (cur && s.lo <= cur.hi + 0.01 * adr && Math.max(cur.hi, s.hi) - cur.lo <= 0.12 * adr) { cur.hi = Math.max(cur.hi, s.hi); cur.src.push(s); }
      else { cur = { lo: s.lo, hi: s.hi, src: [s] }; Z.push(cur); } }
    const ch = 0.04 * adr, out = [];
    for (const z of Z) { z.score = z.src.reduce((a, s) => a + s.w, 0);
      z.struct = z.src.some((s) => /^4H|^1H/.test(s.src)); z.primary = z.score >= 4 && z.struct && z.src.length >= 2;
      let best = null;
      if (z.hi - z.lo <= ch) { const m = (z.lo + z.hi) / 2; best = { lo: m - ch / 2, hi: m + ch / 2 }; }
      else { let bw = -1; for (let a = z.lo; a <= z.hi - ch + 1e-9; a += 0.002 * adr) { const ww = z.src.reduce((q, s) => q + (s.hi >= a && s.lo <= a + ch ? s.w : 0), 0);
          if (ww > bw) { bw = ww; best = { lo: a, hi: a + ch }; } } }
      z.core = best; const mid = (best.lo + best.hi) / 2; if (Math.abs(mid - price) > 0.45 * adr) continue; out.push(z); }
    out.sort((a, b) => b.score - a.score); const kept = [];
    for (const z of out) { if (kept.some((k) => z.core.lo <= k.core.hi && z.core.hi >= k.core.lo)) continue; kept.push(z); }
    const tr = trend4H(cut);
    for (const z of kept) { z.side = z.core.hi < price ? 1 : z.core.lo > price ? -1 : 0;
      z.grp = z.side === 0 ? 'X' : z.primary ? (z.side === tr ? 'G1' : 'G2') : 'G3'; }
    return { cut, adr, atr15, price, trend: tr, zones: kept.filter((z) => z.side !== 0) };
  }
  B1.zonesAt = zonesAt;

  // ---------- trade simulation ----------
  // dir: +1 buy / -1 sell. series: '1' or '15'. Returns {R, pts, exitT, flag}
  function sim(o) { const { dir, entryT, entry, stop, mode, adr, cost, fillBar } = o;
    const risk = (entry - stop) * dir; if (!(risk > 0)) return null;
    const one = B1.bars['1'], use1 = one && one.length && one[0].t <= entryT - 60 && one[one.length - 1].t >= Math.min(entryT + 8 * 3600, B1.dataEnd) - 120;
    const bars = use1 ? one : B1.bars['15'], tf = use1 ? 60 : 900;
    let i = firstAtOrAfter(bars, entryT); const tEnd = entryT + 8 * 3600; let cs = stop, open = 1, pnl = 0, part = false;
    const M = B1.bars['15']; let lastPivT = entryT;
    // stop entry: check the remainder of the fill bar for the stop only (conservative)
    if (fillBar && (dir > 0 ? fillBar.l <= cs : fillBar.h >= cs)) return { R: (-risk - cost) / (risk + cost), pts: -risk, exitT: fillBar.t + 900, flag: 'fillbar' };
    for (; i < bars.length; i++) { const b = bars[i];
      if (b.t >= tEnd || b.t >= B1.dataEnd) { const px = bars[i - 1].c; pnl += open * (px - entry) * dir; open = 0; return fin(b.t >= tEnd ? 'time' : 'eod'); }
      const hitS = dir > 0 ? b.l <= cs : b.h >= cs;
      if (hitS) { pnl += open * (cs - entry) * dir; open = 0; return fin('stop'); }
      const fav = dir > 0 ? b.h - entry : entry - b.l;
      if (mode === 'X1' && fav >= 2 * risk) { pnl += 2 * risk; open = 0; return fin('tp'); }
      if (mode === 'X2' && !part && fav >= 2 * risk) { pnl += 0.5 * 2 * risk; open = 0.5; part = true; }
      if (mode === 'X3') { if (!part && fav >= risk) { pnl += 0.5 * risk; open = 0.5; part = true; cs = entry; }
        if (part && fav >= 2 * risk) { pnl += 0.5 * 2 * risk; open = 0; return fin('tp'); } }
      if (mode === 'X2' && part && (b.t + tf) % 900 === 0) { // trail at each 15m close: the latest confirmed 15m 2-bar pivot after entry
        const j = lastClosed(M, 900, b.t + tf) - 2; if (j >= 2 && M[j].t >= lastPivT) { const p = M[j];
          const isP = dir > 0 ? [j - 2, j - 1, j + 1, j + 2].every((q) => M[q].l > p.l) : [j - 2, j - 1, j + 1, j + 2].every((q) => M[q].h < p.h);
          if (isP) { const ns = dir > 0 ? p.l - 0.005 * adr : p.h + 0.005 * adr; if ((ns - cs) * dir > 0) cs = ns; lastPivT = p.t; } } }
    }
    { const px = bars[bars.length - 1].c; pnl += open * (px - entry) * dir; open = 0; return fin('eod'); }
    function fin(flag) { return { R: (pnl - cost) / (risk + cost), pts: pnl, exitT: bars[Math.min(i, bars.length - 1)].t, flag }; }
  }
  B1.sim = sim;

  // ---------- signals in one session window ----------
  function windowsBetween(t0, t1) { const out = [];
    for (let t = t0; t < t1; t += DAY) { const p = uk(t); if (p.wd === 6) continue;
      for (const [s, sh, eh] of [['A', 0, 7], ['L', 8, 12], ['N', 13, 17]]) { const ws = ukUtc(p.y, p.mo, p.d, sh, 0), we = ukUtc(p.y, p.mo, p.d, eh, 0);
        if (ws < t0 || we > t1) continue; if (p.wd === 0) continue; // no Sunday sessions
        out.push({ s, ws, we, cut: ws - 900 }); } }
    return out; }
  B1.windowsBetween = windowsBetween;

  function findSweeps(M, z, i0, i1, atr15) { // up to two sweep-and-reclaim events on 15m (first, then second beyond the first's extreme)
    const dir = z.side, far = dir > 0 ? z.core.lo : z.core.hi, ev = []; let ext = null, i = i0;
    for (let k = 0; k < 2; k++) { let sw = -1;
      for (; i <= i1; i++) { const b = M[i]; const beyond = dir > 0 ? b.l < (ext === null ? far : ext) : b.h > (ext === null ? far : ext);
        if (beyond) { sw = i; break; }
        if (ext !== null && (dir > 0 ? b.c < far - 0.6 * atr15 : b.c > far + 0.6 * atr15)) { i = i1 + 1; break; } }
      if (sw < 0) break; let x = dir > 0 ? 1e9 : -1e9, rc = -1, dead = false;
      for (let j = sw; j <= Math.min(i1, sw + 7); j++) { const b = M[j]; x = dir > 0 ? Math.min(x, b.l) : Math.max(x, b.h);
        if (dir > 0 ? b.c > far : b.c < far) { rc = j; break; }
        if (dir > 0 ? b.c < far - 0.6 * atr15 : b.c > far + 0.6 * atr15) { dead = true; break; } }
      if (dead || rc < 0) break; ev.push({ sw, rc, ext: x }); ext = x; i = rc + 1; }
    return ev; }

  function evalWindow(W, opts) {
    const M = B1.bars['15'], one = B1.bars['1']; const ctx = zonesAt(W.cut); if (!ctx) return [];
    const i0 = firstAtOrAfter(M, W.ws), i1 = lastClosed(M, 900, W.we); if (i0 > i1) return [];
    const cost = W.s === 'A' ? 0.8 : 0.6, adr = ctx.adr, out = [], day = tdKey(W.ws);
    const R = rng(opts.seed + W.ws);
    // control bands for G1 zones
    const zs = ctx.zones.map((z) => Object.assign({}, z));
    for (const z of ctx.zones.filter((q) => q.grp === 'G1')) for (let c = 0; c < 3; c++) {
      for (let tries = 0; tries < 30; tries++) { const h = z.core.hi - z.core.lo, d = (0.10 + 0.10 * R()) * adr * (R() < 0.5 ? -1 : 1);
        const lo = z.core.lo + d, hi = lo + h; if (z.side > 0 ? hi >= ctx.price : lo <= ctx.price) continue;
        if (ctx.zones.some((q) => lo <= q.core.hi && hi >= q.core.lo)) continue; if (Math.abs((lo + hi) / 2 - ctx.price) > 0.45 * adr) continue;
        zs.push({ core: { lo, hi }, side: z.side, grp: 'C', score: 0, parent: z.core.lo }); break; } }
    for (const z of zs) {
      const dir = z.side, far = dir > 0 ? z.core.lo : z.core.hi, near = dir > 0 ? z.core.hi : z.core.lo;
      const id = W.ws + ':' + z.grp + ':' + far.toFixed(2);
      const rec = { id, day, s: W.s, grp: z.grp, dir, adr, score: z.score, trend: ctx.trend, v: {} };
      // Z5: first touch of the near edge
      for (let i = i0; i <= i1; i++) { const b = M[i]; if (dir > 0 ? b.l <= near : b.h >= near) {
          let mb = 0; for (let j = Math.max(0, i - 2); j <= i; j++) mb = Math.max(mb, Math.abs(M[j].c - M[j].o));
          rec.A1 = mb / ctx.atr15; rec.A2 = ((M[Math.max(0, i - 3)].o - b.c) * dir) / ctx.atr15;
          let mx = 0; for (let j = i; j < M.length && M[j].t < b.t + 8 * 3600; j++) { const q = M[j];
            if (dir > 0 ? q.c < far - 0.6 * ctx.atr15 : q.c > far + 0.6 * ctx.atr15) break; mx = Math.max(mx, dir > 0 ? q.h - near : near - q.l); }
          rec.react = mx / adr; break; } }
      const ev = findSweeps(M, z, i0, i1, ctx.atr15);
      if (ev.length) { const e = ev[0]; const rb = M[e.rc], T = rb.t + 900;
        const s1 = e.ext - dir * 0.005 * adr; rec.riskS1 = ((rb.c - s1) * dir) / adr;
        if (rec.riskS1 > 0 && rec.riskS1 <= 0.25) { rec.sig = 1; rec.T = T;
          const stops = { S1: s1, S3: (dir > 0 ? rb.l : rb.h) - dir * 0.005 * adr };
          const ent = { E2: { t: T, p: rb.c } };
          // E4: stop entry beyond the reclaim bar within the next 2 bars
          const lvl = dir > 0 ? rb.h + 0.01 : rb.l - 0.01;
          for (let j = e.rc + 1; j <= Math.min(M.length - 1, e.rc + 2); j++) if (dir > 0 ? M[j].h >= lvl : M[j].l <= lvl) { ent.E4 = { t: M[j].t + 900, p: lvl + dir * 0.10, fb: M[j] }; break; }
          // E1 and E3 need 1m bars
          const has1 = one && one.length && one[0].t <= M[e.sw].t && one[one.length - 1].t >= T + 3600;
          if (has1) { const a = firstAtOrAfter(one, M[e.sw].t), bEnd = firstAtOrAfter(one, T); let mi = a;
            for (let j = a; j < bEnd; j++) if (dir > 0 ? one[j].l < one[mi].l : one[j].h > one[mi].h) mi = j;
            const Hx = dir > 0 ? one[mi].h : one[mi].l; let hl = dir > 0 ? 1e9 : -1e9;
            for (let j = bEnd; j < one.length && one[j].t < T + 3600; j++) { const q = one[j];
              if (dir > 0 ? q.l < e.ext : q.h > e.ext) break; hl = dir > 0 ? Math.min(hl, q.l) : Math.max(hl, q.h);
              if (dir > 0 ? q.c > Hx : q.c < Hx) { ent.E1 = { t: q.t + 60, p: q.c, s2: hl - dir * 0.005 * adr }; break; } } }
          for (const [en, E] of Object.entries(ent)) for (const sn of ['S1', 'S2', 'S3', 'S4']) {
            if (sn === 'S2' && en !== 'E1') continue;
            const st = sn === 'S2' ? E.s2 : sn === 'S4' ? E.p - dir * 0.15 * adr : stops[sn];
            for (const xn of ['X1', 'X2', 'X3', 'X4']) { const r = sim({ dir, entryT: E.t, entry: E.p, stop: st, mode: xn, adr, cost, fillBar: en === 'E4' ? E.fb : null });
              if (r) rec.v[en + sn + xn] = +r.R.toFixed(3); } }
          // Z4: second sweep (stop beyond the second extreme), E2 and E1-like via E2 only on 15m
          if (ev[1]) { const e2 = ev[1], rb2 = M[e2.rc]; const st2 = e2.ext - dir * 0.005 * adr;
            if ((((rb2.c - st2) * dir) / adr) <= 0.25) { const r = sim({ dir, entryT: rb2.t + 900, entry: rb2.c, stop: st2, mode: 'X1', adr, cost });
              if (r) { rec.second = +r.R.toFixed(3); rec.secondAfterStop = rec.v.E2S1X1 !== undefined && rec.v.E2S1X1 < 0 ? 1 : 0; } } }
        } }
      // E3: early 1m entry on the first 1m close back inside after a 1m sweep (includes sweeps that never reclaim on 15m)
      if (one && one.length && one[0].t <= W.ws && one[one.length - 1].t >= W.we) {
        const a = firstAtOrAfter(one, W.ws), b = firstAtOrAfter(one, W.we); let sw = -1, x = dir > 0 ? 1e9 : -1e9;
        for (let j = a; j < b; j++) { const q = one[j];
          if (sw < 0) { if (dir > 0 ? q.l < far : q.h > far) sw = j; else continue; }
          x = dir > 0 ? Math.min(x, q.l) : Math.max(x, q.h);
          const k = lastClosed(M, 900, q.t + 60); if (k >= 0 && M[k].t >= one[sw].t - 899 && (dir > 0 ? M[k].c < far - 0.6 * ctx.atr15 : M[k].c > far + 0.6 * ctx.atr15)) break;
          if (q.t - one[sw].t >= 8 * 900) break;
          if (dir > 0 ? q.c > far : q.c < far) { const st = x - dir * 0.005 * adr;
            if ((((q.c - st) * dir) / adr) <= 0.25) { const r = sim({ dir, entryT: q.t + 60, entry: q.c, stop: st, mode: 'X1', adr, cost });
              if (r) rec.v.E3S1X1 = +r.R.toFixed(3); rec.e3reclaimed = rec.sig ? 1 : 0; } break; } } }
      out.push(rec);
    }
    // BM-b: random-time trend entries, 10 per real G1 baseline signal in this window
    const g1 = out.filter((r) => r.grp === 'G1' && r.v.E2S1X1 !== undefined);
    for (const g of g1) for (let k = 0; k < 10; k++) { const j = i0 + Math.floor(R() * (i1 - i0 + 1)); const b = M[j]; const dir = ctx.trend || g.dir;
      const rk = (opts.riskPool && opts.riskPool.length ? opts.riskPool[Math.floor(R() * opts.riskPool.length)] : g.riskS1) * adr;
      const r = sim({ dir, entryT: b.t + 900, entry: b.c, stop: b.c - dir * rk, mode: 'X1', adr, cost });
      if (r) out.push({ id: g.id + ':R' + k, day, s: W.s, grp: 'BMb', dir, adr, v: { E2S1X1: +r.R.toFixed(3) } }); }
    return out;
  }

  // ---------- run over a period ----------
  B1.run = function (t0, t1, opts) { opts = Object.assign({ seed: 20261217 }, opts || {});
    const W = windowsBetween(t0, t1); const res = [];
    for (const w of W) { try { res.push(...evalWindow(w, opts)); } catch (e) { res.push({ err: String(e), ws: w.ws }); } }
    return res; };

  // ---------- statistics ----------
  B1.stats = function (R) { const n = R.length; if (!n) return { n: 0 };
    const w = R.filter((x) => x > 0), l = R.filter((x) => x <= 0); let eq = 0, pk = 0, dd = 0, run = 0, mr = 0;
    for (const x of R) { eq += x; pk = Math.max(pk, eq); dd = Math.max(dd, pk - eq); run = x <= 0 ? run + 1 : 0; mr = Math.max(mr, run); }
    const sw = w.reduce((a, b) => a + b, 0), sl = -l.reduce((a, b) => a + b, 0);
    return { n, win: +(w.length / n).toFixed(3), avgW: w.length ? +(sw / w.length).toFixed(2) : 0, avgL: l.length ? +(-sl / l.length).toFixed(2) : 0,
      exp: +((sw - sl) / n).toFixed(3), pf: sl ? +(sw / sl).toFixed(2) : null, tot: +(sw - sl).toFixed(1), dd: +dd.toFixed(1), run: mr }; };
  // day-block bootstrap: 90% CI of the mean; items = [{day, x}]
  B1.boot = function (items, reps, seed) { reps = reps || 10000; const R = rng(seed || 7); const by = new Map();
    for (const it of items) { const a = by.get(it.day) || []; a.push(it.x); by.set(it.day, a); }
    const days = [...by.values()]; if (!days.length) return null; const means = [];
    for (let r = 0; r < reps; r++) { let s = 0, k = 0; for (let d = 0; d < days.length; d++) { const a = days[Math.floor(R() * days.length)]; for (const x of a) { s += x; k++; } } means.push(k ? s / k : 0); }
    means.sort((a, b) => a - b); return [+means[Math.floor(0.05 * reps)].toFixed(3), +means[Math.floor(0.95 * reps)].toFixed(3)]; };
})();
// Driver used for discovery (17 Dec 2026): bars loaded from the live chart into window.__B1.bars['1'|'15'|'60'|'240'] by setResolution
// + mainSeries().requestMoreData until stable; dataEnd = last 15m close.
// pass 1: r1 = run(4 Feb 2026, 17 Dec 2026 00:00 UTC); pool = G1 signal riskS1 values; pass 2: run(..., {riskPool: pool}).

