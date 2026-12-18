// Batch 4c: sign-flip null for session-extreme timing, and an hour map of daily extremes (browser JavaScript).
// Protocol: tests/batch4c_timing_protocol.md. Needs window.__B1.util, __B2 (rng, excess), __B4 (sessions). No orders are placed.
(function () {
  const B6 = (window.__B6 = window.__B6 || {}); const U = window.__B1.util, B2 = window.__B2, B4 = window.__B4;
  const flipPath = (bars, R) => { let px = bars[0].o; return bars.map((b) => { let h = b.h - b.o, l = b.l - b.o, c = b.c - b.o; if (R() < 0.5) { const nh = -l, nl = -h; h = nh; l = nl; c = -c; } const o = { h: px + h, l: px + l }; px += c; return o; }); };
  const early = (path, k) => { let ih = 0, il = 0; for (let i = 1; i < path.length; i++) { if (path[i].h > path[ih].h) ih = i; if (path[i].l < path[il].l) il = i; } return ih < k || il < k ? 1 : 0; };
  B6.q1 = function (M, t0, t1, reps, seed) { const R = B2.rng(seed || 61); const out = [];
    for (const x of B4.sessions(M)) { if (!(x.sadr > 0)) continue; const t = M[x.i0].t; if (t < t0 || t >= t1) continue; const bars = M.slice(x.i0, x.i1 + 1);
      let c = 0; for (let r = 0; r < reps; r++) c += early(flipPath(bars, R), 4); out.push({ day: x.day, s: x.s, hit: early(bars, 4), p0: c / reps }); }
    return out; };
  B6.q2 = function (M, t0, t1, reps, seed) { const R = B2.rng(seed || 62); const days = new Map(), list = [];
    for (let i = 0; i < M.length; i++) { const k = U.tdKey(M[i].t); let d = days.get(k); if (!d) { d = { k, idx: [] }; days.set(k, d); list.push(d); } d.idx.push(i); }
    const out = [];
    for (const d of list) { if (d.idx.length < 85) continue; const t = M[d.idx[0]].t; if (t < t0 || t >= t1) continue; const bars = d.idx.map((i) => M[i]); const hrs = bars.map((b) => U.uk(b.t).h);
      const ext = (path) => { let ih = 0, il = 0; for (let i = 1; i < path.length; i++) { if (path[i].h > path[ih].h) ih = i; if (path[i].l < path[il].l) il = i; } return [ih, il]; };
      const [rh, rl] = ext(bars); const realH = new Array(24).fill(0), realHi = new Array(24).fill(0), realLo = new Array(24).fill(0);
      realH[hrs[rh]] = 1; realH[hrs[rl]] = 1; realHi[hrs[rh]] = 1; realLo[hrs[rl]] = 1;
      const nul = new Array(24).fill(0); for (let r = 0; r < reps; r++) { const [a, b] = ext(flipPath(bars, R)); const seen = new Set([hrs[a], hrs[b]]); for (const h of seen) nul[h]++; }
      out.push({ day: d.k, real: realH, hi: realHi, lo: realLo, nul: nul.map((v) => v / reps) }); }
    return out; };
})();
