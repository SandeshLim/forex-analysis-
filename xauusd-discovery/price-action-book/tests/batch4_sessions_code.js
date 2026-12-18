// Batch 4: session structure (browser JavaScript). Protocol: tests/batch4_sessions_protocol.md.
// Needs window.__B1.util and window.__B2 (excess, diff, rng). Bars: 15m {t,o,h,l,c}. No orders are placed.
(function () {
  const B4 = (window.__B4 = window.__B4 || {}); const U = window.__B1.util; const B2 = window.__B2;
  const SES = { A: [0, 7], L: [8, 12], N: [13, 17] };
  function sessions(M) { // group 15m bars into user sessions by UK date
    const map = new Map(), list = [];
    for (let i = 0; i < M.length; i++) { const p = U.uk(M[i].t); const hh = p.h + p.mi / 60; let s = null;
      for (const [k, [a, b]] of Object.entries(SES)) if (hh >= a && hh < b) s = k; if (!s || p.wd === 0 || p.wd === 6) continue;
      const key = p.y + '-' + p.mo + '-' + p.d + s; let x = map.get(key);
      if (!x) { x = { key, s, i0: i, i1: i, n: 0, date: Date.UTC(p.y, p.mo, p.d) / 1000 }; map.set(key, x); list.push(x); } x.i1 = i; x.n++; }
    const exp = { A: 28, L: 16, N: 16 }; const ok = list.filter((x) => x.n >= 0.9 * exp[x.s]);
    for (const x of ok) { let h = -1e9, l = 1e9; for (let i = x.i0; i <= x.i1; i++) { h = Math.max(h, M[i].h); l = Math.min(l, M[i].l); } x.h = h; x.l = l; x.o = M[x.i0].o; x.c = M[x.i1].c; x.day = U.tdKey(M[x.i0].t); }
    for (const s of ['A', 'L', 'N']) { const xs = ok.filter((x) => x.s === s); for (let j = 0; j < xs.length; j++) { const prev = xs.slice(Math.max(0, j - 14), j); xs[j].sadr = prev.length === 14 ? prev.reduce((a, y) => a + y.h - y.l, 0) / 14 : NaN; xs[j].idx = j; } }
    return ok; }
  function dailyADR(M) { const m = new Map(), arr = []; for (const b of M) { const k = U.tdKey(b.t); let d = m.get(k); if (!d) { d = { k, h: b.h, l: b.l, n: 0 }; m.set(k, d); arr.push(d); } d.h = Math.max(d.h, b.h); d.l = Math.min(d.l, b.l); d.n++; }
    const out = new Map(); for (let j = 0; j < arr.length; j++) { const prev = []; for (let q = j - 1; q >= 0 && prev.length < 14; q--) if (arr[q].n >= 60) prev.push(arr[q].h - arr[q].l); out.set(arr[j].k, prev.length === 14 ? prev.reduce((a, b) => a + b, 0) / 14 : NaN); } return out; }
  // M15: is the session high or low set within the first k bars? Real vs shuffle null.
  function early(path, k) { let h = -1e9, l = 1e9, ih = 0, il = 0; for (let i = 0; i < path.length; i++) { if (path[i].h > h) { h = path[i].h; ih = i; } if (path[i].l < l) { l = path[i].l; il = i; } } return (ih < k || il < k) ? 1 : 0; }
  B4.m15 = function (M, S, k, reps, seed) { const R = B2.rng(seed || 15); const out = [];
    for (const x of S) { if (!(x.sadr > 0)) continue; const bars = M.slice(x.i0, x.i1 + 1); const real = early(bars, k);
      const shp = bars.map((b) => ({ h: b.h - b.o, l: b.l - b.o, c: b.c - b.o })); let cnt = 0;
      for (let r = 0; r < reps; r++) { const a = shp.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
        let px = x.o; const path = a.map((s) => { const b = { h: px + s.h, l: px + s.l }; px += s.c; return b; }); cnt += early(path, k); }
      out.push({ day: x.day, s: x.s, t: M[x.i0].t, hit: real, p0: cnt / reps }); }
    return out; };
  // M14: opening range vs rest of the session
  // M14 (amendment A1): the outcomes are compared with a null that keeps the first hour and reshuffles the bars after it
  B4.m14 = function (M, S, reps, seed) { const R = B2.rng(seed || 41); reps = reps || 100; const out = [];
    const meas = (x, path) => { let h = -1e9, l = 1e9; for (const b of path) { h = Math.max(h, b.h); l = Math.min(l, b.l); } const rng = h - l, c = path[path.length - 1].c, pos = (c - l) / (rng || 1);
      return { rng, trend: rng >= x.sadr && (pos >= 0.75 || pos <= 0.25) ? 1 : 0 }; };
    for (const x of S) { if (!(x.sadr > 0)) continue; const bars = M.slice(x.i0, x.i1 + 1); if (bars.length < 6) continue;
      let oh = -1e9, ol = 1e9; for (let i = 0; i < 4; i++) { oh = Math.max(oh, bars[i].h); ol = Math.min(ol, bars[i].l); }
      const real = meas(x, bars); const head = bars.slice(0, 4); const tail = bars.slice(4).map((b) => ({ h: b.h - b.o, l: b.l - b.o, c: b.c - b.o }));
      let sr = 0, st = 0;
      for (let r = 0; r < reps; r++) { const a = tail.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
        let px = head[3].c; const path = head.concat(a.map((q) => { const b = { h: px + q.h, l: px + q.l, c: px + q.c }; px += q.c; return b; })); const m = meas(x, path); sr += m.rng; st += m.trend; }
      const orr = (oh - ol) / x.sadr, rest = (real.rng - (oh - ol)) / x.sadr, restNull = (sr / reps - (oh - ol)) / x.sadr;
      out.push({ day: x.day, s: x.s, t: bars[0].t, orr, rest, restEx: rest - restNull, trend: real.trend, trendNull: st / reps, trendEx: real.trend - st / reps }); }
    return out; };
  B4.spearman = function (a, b) { const rk = (v) => { const idx = v.map((x, i) => [x, i]).sort((p, q) => p[0] - q[0]); const r = new Array(v.length); idx.forEach(([, i], k) => (r[i] = k)); return r; };
    const ra = rk(a), rb = rk(b), n = a.length, ma = (n - 1) / 2; let s = 0, sa = 0, sb = 0; for (let i = 0; i < n; i++) { s += (ra[i] - ma) * (rb[i] - ma); sa += (ra[i] - ma) ** 2; sb += (rb[i] - ma) ** 2; } return s / Math.sqrt(sa * sb); };
  B4.bootRho = function (E, reps, seed, key) { key = key || 'restEx'; const R = B2.rng(seed || 14); const by = new Map(); for (const e of E) { const a = by.get(e.day) || []; a.push(e); by.set(e.day, a); } const ds = [...by.values()]; const v = [];
    for (let r = 0; r < reps; r++) { const A = []; for (let i = 0; i < ds.length; i++) A.push(...ds[Math.floor(R() * ds.length)]); v.push(B4.spearman(A.map((e) => e.orr), A.map((e) => e[key]))); }
    v.sort((a, b) => a - b); const le = v.filter((x) => x <= 0).length / reps, ge = v.filter((x) => x >= 0).length / reps;
    return { n: E.length, rho: +B4.spearman(E.map((e) => e.orr), E.map((e) => e[key])).toFixed(3), ci: [+v[Math.floor(0.05 * reps)].toFixed(3), +v[Math.floor(0.95 * reps)].toFixed(3)], p: +Math.min(1, 2 * Math.min(le, ge)).toFixed(4) }; };
  // M16: strong London -> lull -> NY
  B4.m16 = function (M, adrMap) { const out = []; const byDate = new Map();
    for (let i = 0; i < M.length; i++) { const p = U.uk(M[i].t); if (p.wd === 0 || p.wd === 6) continue; const key = p.y + '-' + p.mo + '-' + p.d; let d = byDate.get(key); if (!d) { d = { L: [], Z: [], N: [] }; byDate.set(key, d); }
      const hh = p.h + p.mi / 60; if (hh >= 8 && hh < 12) d.L.push(i); else if (hh >= 12 && hh < 13.5) d.Z.push(i); else if (hh >= 13.5 && hh < 17) d.N.push(i); }
    for (const [, d] of byDate) { if (d.L.length < 15 || d.Z.length < 6 || d.N.length < 13) continue; const adr = adrMap.get(U.tdKey(M[d.L[0]].t)); if (!(adr > 0)) continue;
      const lo8 = M[d.L[0]].o, c12 = M[d.L[d.L.length - 1]].c; let lh = -1e9, ll = 1e9; for (const i of d.L) { lh = Math.max(lh, M[i].h); ll = Math.min(ll, M[i].l); }
      const mv = c12 - lo8, dir = mv > 0 ? 1 : -1, pos = (c12 - ll) / (lh - ll || 1);
      const strong = Math.abs(mv) >= 0.5 * adr && (dir > 0 ? pos >= 0.75 : pos <= 0.25);
      let zh = -1e9, zl = 1e9; for (const i of d.Z) { zh = Math.max(zh, M[i].h); zl = Math.min(zl, M[i].l); } const lull = zh - zl <= 0.4 * Math.abs(mv);
      const P = M[d.Z[d.Z.length - 1]].c, T = dir > 0 ? zh : zl, S = dir > 0 ? zl : zh; let hit = null, firstAgainst = 0, seen = 0;
      for (const i of d.N) { const b = M[i]; const hT = dir > 0 ? b.h > T : b.l < T, hS = dir > 0 ? b.l < S : b.h > S;
        if (hT && hS) { hit = 0.5; break; } if (hS && !seen) { firstAgainst = 1; seen = 1; hit = 0; break; } if (hT) { hit = 1; break; } }
      let nyFar = 0; for (const i of d.N) nyFar = Math.max(nyFar, dir > 0 ? M[i].h - P : P - M[i].l);
      const p0 = Math.abs(P - S) / (Math.abs(P - T) + Math.abs(P - S) || 1);
      out.push({ day: U.tdKey(M[d.L[0]].t), t: M[d.L[0]].t, strong: strong ? 1 : 0, lull: lull ? 1 : 0, hit, p0, ratio: nyFar / Math.abs(mv || 1), firstAgainst }); }
    return out; };
  B4.sessions = sessions; B4.dailyADR = dailyADR;
})();
