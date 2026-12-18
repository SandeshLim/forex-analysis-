// Batch 7: measured moves (M08), three pushes (B8), strength checklist (M12). Protocol: tests/batch7_moves_protocol.md.
// Browser JavaScript. Needs window.__B1.util, __B2.rng and __B3.prep from earlier batches. No orders are placed.
(function () {
  const B9 = (window.__B9 = window.__B9 || {}); const U = window.__B1.util; const rng = window.__B2.rng;
  const tbd = (b, d) => b.h > b.l && (b.c - b.o) * d > 0 && Math.abs(b.c - b.o) >= 0.5 * (b.h - b.l);
  const mp0 = (P, T, S) => Math.abs(P - S) / (Math.abs(P - T) + Math.abs(P - S));
  // first of T / S reached from bar i on (no horizon); both in one bar = 0.5
  function res(B, i, T, S) { const up = T > S; for (; i < B.length; i++) { const b = B[i]; const hT = up ? b.h >= T : b.l <= T, hS = up ? b.l <= S : b.h >= S;
      if (hT && hS) return { hit: 0.5, end: i }; if (hT) return { hit: 1, end: i }; if (hS) return { hit: 0, end: i }; } return null; }

  // ---------- M08: measured move from a spike ----------
  B9.m08 = function (B, X, t0, t1) { const A = [], R = []; let busy = -1;
    for (let i = 15; i < B.length - 2; i++) { if (i <= busy) continue;
      for (const d of [1, -1]) { const part = (k) => tbd(B[k], d) && (B[k].c - B[k - 1].c) * d > 0;
        if (!part(i) || part(i - 1)) continue; let j = i; while (j + 1 < B.length && part(j + 1)) j++;
        const e = j + 1; if (j - i + 1 < 3 || e >= B.length - 1) continue; const be = B[e]; if (be.t < t0 || be.t >= t1) continue;
        const a = X.atr[i - 1], H = Math.abs(B[j].c - B[i].o); if (!(a > 0) || H < 3 * a) continue;
        const T = B[j].c + d * H, S = B[i].o, P = be.c; if (d > 0 ? be.h >= T || be.l <= S : be.l <= T || be.h >= S) continue;
        const r = res(B, e + 1, T, S); if (!r) continue; const day = U.tdKey(be.t);
        A.push({ t: be.t, day, hit: r.hit, p0: mp0(P, T, S), d });
        for (const f of [0.75, 1, 1.25]) { const L = B[j].c + d * f * H; let k = -1;
          for (let m = e; m < B.length; m++) { const y = B[m]; const sH = d > 0 ? y.l <= S : y.h >= S, lH = d > 0 ? y.h >= L : y.l <= L; if (lH) { k = sH ? -1 : m; break; } if (sH) break; }
          if (k < 0) continue; const Q = B[k].c, Tr = L - d * 0.5 * H, Sr = L + d * 0.5 * H; if (d > 0 ? Q <= Tr || Q >= Sr : Q >= Tr || Q <= Sr) continue;
          const r2 = res(B, k + 1, Tr, Sr); if (r2) R.push({ t: B[k].t, day, f, hit: r2.hit, p0: mp0(Q, Tr, Sr) }); }
        busy = Math.min(r.end, e + 20); break; } }
    return { A, R }; };

  // ---------- B8: push counts at confirmed swing highs / lows ----------
  B9.b8 = function (B, X, t0, t1) { const piv = [], ev = [], busy = { 2: -1, 3: -1, 4: -1 };
    for (let c = 4; c < B.length - 1; c++) { const i = c - 2; let isH = true, isL = true;
      for (let k = i - 2; k <= i + 2; k++) { if (k === i) continue; if (!(B[i].h > B[k].h)) isH = false; if (!(B[i].l < B[k].l)) isL = false; }
      if (isH === isL) continue; const s = isH ? 1 : -1, v = isH ? B[i].h : B[i].l; const last = piv[piv.length - 1];
      if (last && last.s === s) { if (s * (v - last.v) > 0) { last.v = v; last.i = i; } else continue; } else piv.push({ s, v, i });
      const h = piv.length - 1, a = X.atr[c]; if (!(a > 0) || h < 1 || s * (piv[h].v - piv[h - 1].v) < a) continue;
      let n = 1, k = h; while (k - 3 >= 0) { const Hp = piv[k - 2], Lb = piv[k - 1], Lp = piv[k - 3];
        if (s * (piv[k].v - Hp.v) > 0 && s * (Lb.v - Lp.v) > 0 && s * (Hp.v - Lp.v) >= a) { n++; k -= 2; } else break; }
      if (n < 2) continue; const cls = Math.min(n, 4); if (c <= busy[cls] || B[c].t < t0 || B[c].t >= t1) continue;
      const P = B[c].c, T = piv[h - 1].v; if (s * (P - T) <= 0) continue; const S = P + (P - T); const r = res(B, c + 1, T, S); if (!r) continue;
      const shrink = n >= 3 ? (s * (piv[h].v - piv[h - 2].v) < s * (piv[h - 2].v - piv[h - 4].v) ? 1 : 0) : null;
      ev.push({ t: B[c].t, day: U.tdKey(B[c].t), cls, shrink, hit: r.hit, p0: mp0(P, T, S), s }); busy[cls] = Math.min(r.end, c + 20); }
    return ev; };

  // ---------- M12: strength checklist at a fixed cut ----------
  // o.w0 = window start hour (UK), o.ref = [start, end) UK hours of the reference session for feature 8
  B9.m12 = function (B, X, t0, t1, o) { o = o || { w0: 13, ref: [8, 12] }; const days = new Map();
    for (let i = 0; i < B.length; i++) { const t = B[i].t; if (t < t0 || t >= t1) continue; const k = U.tdKey(t); const g = days.get(k) || { w: {}, ref: [], last: -1 }; const u = U.uk(t);
      const slot = (u.h - o.w0) * 4 + u.mi / 15; if (slot >= 0 && slot < 8 && u.mi % 15 === 0) g.w[slot] = i; if (u.h >= o.ref[0] && u.h < o.ref[1]) g.ref.push(i); g.last = i; days.set(k, g); }
    const out = [];
    for (const [day, g] of days) { const idx = []; for (let s = 0; s < 8; s++) if (g.w[s] !== undefined) idx.push(g.w[s]); if (idx.length < 8 || g.ref.length < 12 || g.last <= idx[7]) continue;
      if (Math.max(...g.ref) > idx[0]) continue; const W = idx.map((k) => B[k]); const O = W[0].o, P = W[7].c, d = Math.sign(P - O); if (!d) continue;
      const hi = Math.max(...W.map((b) => b.h)), lo = Math.min(...W.map((b) => b.l)), rg = hi - lo; let pb = 0, run = d > 0 ? -1e12 : 1e12;
      for (const b of W) { if (d > 0) { pb = Math.max(pb, run - b.l); run = Math.max(run, b.h); } else { pb = Math.max(pb, b.h - run); run = Math.min(run, b.l); } }
      let cp = 0, rr = 0, best = 0, ov = 0; for (let q = 0; q < 8; q++) { const b = W[q], r = b.h - b.l; cp += r > 0 ? (d > 0 ? (b.c - b.l) / r : (b.h - b.c) / r) : 0.5;
        if (q) { rr = (b.c - W[q - 1].c) * d > 0 ? rr + 1 : 0; best = Math.max(best, rr); const p = W[q - 1], mr = Math.min(r, p.h - p.l); ov += mr > 0 ? Math.max(0, Math.min(b.h, p.h) - Math.max(b.l, p.l)) / mr : 1; } }
      const rh = Math.max(...g.ref.map((k) => B[k].h)), rl = Math.min(...g.ref.map((k) => B[k].l));
      const F = [W.filter((b) => tbd(b, d)).length >= 4, W.filter((b) => tbd(b, -d)).length <= 1, pb <= rg / 3, cp / 8 >= 0.6, best >= 3,
        idx.every((k) => (B[k].c - X.ema[k]) * d > 0), d > 0 ? Math.max(W[6].h, W[7].h) >= hi : Math.min(W[6].l, W[7].l) <= lo, d > 0 ? P > rh : P < rl, ov / 7 <= 0.5];
      const E = B[g.last].c, hit = (E - P) * d > 0 ? 1 : (E - P) * d < 0 ? 0 : 0.5;
      out.push({ t: W[0].t, day, d, score: F.filter(Boolean).length, F: F.map(Number).join(''), m: Math.abs(P - O) / X.atr[idx[7]], hit, p0: 0.5 }); }
    return out; };

  // ---------- statistics: day-block bootstrap of any statistic ----------
  B9.bs = function (items, stat, reps, seed) { const R = rng(seed || 11); const by = new Map(); for (const x of items) { const a = by.get(x.day) || []; a.push(x); by.set(x.day, a); }
    const ds = [...by.values()], est = stat(items); if (!(isFinite(est))) return { est: null }; const v = [];
    for (let r = 0; r < (reps || 10000); r++) { const s = []; for (let q = 0; q < ds.length; q++) { const a = ds[Math.floor(R() * ds.length)]; for (const x of a) s.push(x); } const y = stat(s); if (isFinite(y)) v.push(y); }
    v.sort((a, b) => a - b); const le = v.filter((x) => x <= 0).length / v.length, ge = v.filter((x) => x >= 0).length / v.length;
    return { est: +est.toFixed(3), ci: [+v[Math.floor(0.05 * v.length)].toFixed(3), +v[Math.floor(0.95 * v.length)].toFixed(3)], p: +Math.min(1, 2 * Math.min(le, ge)).toFixed(4) }; };
  const ex = (a) => (a.length ? a.reduce((s, x) => s + x.hit - x.p0, 0) / a.length : NaN);
  const hr = (a) => (a.length ? a.reduce((s, x) => s + x.hit, 0) / a.length : NaN);
  B9.stats = {
    M08a: (A) => ex(A),
    M08b: (R) => ex(R.filter((x) => x.f === 1)) - (ex(R.filter((x) => x.f === 0.75)) + ex(R.filter((x) => x.f === 1.25))) / 2,
    B8a: (E) => ex(E.filter((x) => x.cls === 3)),
    B8b: (E) => ex(E.filter((x) => x.cls === 3)) - ex(E.filter((x) => x.cls === 2)),
    B8c: (E) => ex(E.filter((x) => x.cls === 3 && x.shrink === 1)) - ex(E.filter((x) => x.cls === 3 && x.shrink === 0)),
    M12a: (D) => hr(D.filter((x) => x.score >= 6)) - hr(D.filter((x) => x.score <= 3)),
    M12b: (D) => hr(D.filter((x) => x.score >= 6)) - hr(D.filter((x) => x.score <= 3)) - (hr(D.filter((x) => x.mt === 3)) - hr(D.filter((x) => x.mt === 1))) };
  // tercile labels for m, cut within the split
  B9.terc = function (D) { const s = D.map((x) => x.m).sort((a, b) => a - b); const c1 = s[Math.floor(s.length / 3)], c2 = s[Math.floor((2 * s.length) / 3)]; D.forEach((x) => (x.mt = x.m < c1 ? 1 : x.m < c2 ? 2 : 3)); return D; };

  // ---------- random-walk bars: keep each real bar's time and range, randomise the path ----------
  B9.synth = function (B, seed) { const R = rng(seed || 3); const g = () => { let u = 0, v = 0; while (!u) u = R(); while (!v) v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const out = []; let p = B[0].o; for (const b of B) { const sd = (b.h - b.l) / (1.596 * Math.sqrt(15)); let h = p, l = p, c = p; for (let k = 0; k < 15; k++) { c += sd * g(); h = Math.max(h, c); l = Math.min(l, c); }
      out.push({ t: b.t, o: p, h, l, c }); p = c; } return out; };

  // run every test on one split; returns the raw events
  B9.all = function (B, t0, t1) { const X = window.__B3.prep(B); const m = B9.m08(B, X, t0, t1); return { A: m.A, R: m.R, E: B9.b8(B, X, t0, t1), D: B9.terc(B9.m12(B, X, t0, t1)), L: B9.terc(B9.m12(B, X, t0, t1, { w0: 8, ref: [0, 7] })), X }; };
  B9.summ = function (ev, reps) { const o = {}; const S = B9.stats; o.M08a = B9.bs(ev.A, S.M08a, reps); o.M08b = B9.bs(ev.R, S.M08b, reps); o.B8a = B9.bs(ev.E, S.B8a, reps); o.B8b = B9.bs(ev.E, S.B8b, reps);
    o.B8c = B9.bs(ev.E, S.B8c, reps); o.M12a = B9.bs(ev.D, S.M12a, reps); o.M12b = B9.bs(ev.D, S.M12b, reps); return o; };
})();
// Splits (UTC seconds): discovery = live 15m bars, 3 Feb 2026 00:00 to 17 Dec 2026 00:00 (UK); validation = __B1.val.S24/S25 bars['15'];
// holdout = S19, S21, S22, S23. Each split runs on its own bar array, using all its bars.
