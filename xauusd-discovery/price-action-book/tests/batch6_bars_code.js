// Batch 6: the book's signal-bar patterns (browser JavaScript). Protocol: tests/batch6_bars_protocol.md.
// Needs window.__B1.util and __B3.prep. No orders are placed.
(function () {
  const B8 = (window.__B8 = window.__B8 || {}); const U = window.__B1.util;
  const tb = (b) => b.h > b.l && Math.abs(b.c - b.o) >= 0.5 * (b.h - b.l);
  function resolve(B, i, P, T, S) { const up = T > P; for (; i < B.length; i++) { const b = B[i]; const hT = up ? b.h >= T : b.l <= T, hS = up ? b.l <= S : b.h >= S; if (hS && hT) return 0.5; if (hS) return 0; if (hT) return [1, i]; if (false) break; } return null; }
  // stop entry beyond `lvl` in direction d within bars s+1..s+3; returns {hit, end}
  function enter(B, s, d, lvl, a) { for (let j = s + 1; j <= Math.min(B.length - 1, s + 3); j++) { const x = B[j]; if (d > 0 ? x.h > lvl : x.l < lvl) {
        const P = lvl, T = P + d * a, S = P - d * a; const hT = d > 0 ? x.h >= T : x.l <= T, hS = d > 0 ? x.l <= S : x.h >= S;
        // amendment A1: any T/S touch inside the fill bar is neutral (0.5 / 0.5); otherwise p0 is measured from the fill bar's close
        if (hT || hS) return { hit: 0.5, p0: 0.5, end: j }; const q0 = Math.abs(x.c - S) / Math.abs(T - S);
        for (let k = j + 1; k < B.length; k++) { const y = B[k]; const t1 = d > 0 ? y.h >= T : y.l <= T, s1 = d > 0 ? y.l <= S : y.h >= S;
          if (t1 && s1) return { hit: 0.5, p0: q0, end: k }; if (s1) return { hit: 0, p0: q0, end: k }; if (t1) return { hit: 1, p0: q0, end: k }; } return null; } }
    return undefined; }
  // breakout of either side within the next 3 bars: whichever side breaks first (both in the same bar = skip)
  function either(B, s, hi, lo, a) { for (let j = s + 1; j <= Math.min(B.length - 1, s + 3); j++) { const x = B[j]; const u = x.h > hi, dn = x.l < lo; if (u && dn) return { skip: 1 }; if (u || dn) { const d = u ? 1 : -1; const r = enter(B, j - 1, d, d > 0 ? hi : lo, a); return r ? Object.assign(r, { d }) : r; } } return undefined; }
  B8.run = function (B, X, t0, t1) { const ev = { B1: [], B2: [], B3: [], B4: [], B6: [], B7: [] }; const busy = { B1: -1, B2: -1, B3: -1, B4: -1, B6: -1, B7: -1 };
    const push = (k, i, r, extra) => { if (!r || r.skip || typeof r.hit !== 'number') return; ev[k].push(Object.assign({ t: B[i].t, day: U.tdKey(B[i].t), hit: r.hit, p0: r.p0 }, extra || {})); busy[k] = Math.min(r.end, i + 20); };
    for (let i = 21; i < B.length - 4; i++) { const b = B[i], p = B[i - 1], a = X.atr[i]; if (!(a > 0) || b.t < t0 || b.t >= t1) continue;
      // B1 two-bar reversal (bar 1 = p, bar 2 = b)
      if (i > busy.B1) for (const d of [1, -1]) { let ext = true; for (let j = i - 10; j < i - 1; j++) if (d > 0 ? B[j].l < p.l : B[j].h > p.h) { ext = false; break; }
        const r1 = p.h - p.l, r2 = b.h - b.l; const ov = Math.min(p.h, b.h) - Math.max(p.l, b.l);
        if (ext && tb(p) && tb(b) && (p.c - p.o) * d < 0 && (b.c - b.o) * d > 0 && r2 >= 0.7 * r1 && r2 <= 1.3 * r1 && ov > 0.75 * r1) { push('B1', i, enter(B, i, d, d > 0 ? Math.max(p.h, b.h) : Math.min(p.l, b.l), a), { side: d }); break; } }
      // B2 outside bar
      if (i > busy.B2 && b.h > p.h && b.l < p.l && b.h - b.l >= 1.5 * (p.h - p.l)) push('B2', i, either(B, i, b.h, b.l, a));
      // B3 inside bar after a breakout bar (p = breakout bar, b = inside bar)
      if (i > busy.B3 && b.h <= p.h && b.l >= p.l && tb(p) && p.h - p.l >= X.atr[i - 1]) { let hh = -1e9, ll = 1e9; for (let j = i - 11; j < i - 1; j++) { hh = Math.max(hh, B[j].h); ll = Math.min(ll, B[j].l); }
        const d = p.c > hh ? 1 : p.c < ll ? -1 : 0; if (d) { const col = (b.c - b.o) * d > 0 ? 'with' : (b.c - b.o) * d < 0 ? 'opp' : 'doji'; push('B3', i, enter(B, i, d, d > 0 ? b.h : b.l, a), { col }); } }
      // B4 ii (b inside p, p inside B[i-2])
      if (i > busy.B4 && b.h <= p.h && b.l >= p.l && p.h <= B[i - 2].h && p.l >= B[i - 2].l) { const tr = b.c > X.ema[i] ? 1 : -1; const r = either(B, i, b.h, b.l, a); if (r && !r.skip && typeof r.hit === 'number') push('B4', i, r, { rel: r.d === tr ? 'with' : 'counter' }); }
      // B6 shaved-close bull or bear bar in a trend state
      if (i > busy.B6) for (const d of [1, -1]) { const st = d > 0 ? X.above[i] : X.below[i]; if (st < 20) continue;
        if (tb(b) && (b.c - b.o) * d > 0 && (d > 0 ? b.c >= b.h - 0.05 * (b.h - b.l) : b.c <= b.l + 0.05 * (b.h - b.l))) { push('B6', i, enter(B, i, d, d > 0 ? b.h : b.l, a), { side: d }); break; } }
      // B7 reversal-bar quality at a 20-bar extreme
      if (i > busy.B7) for (const d of [1, -1]) { let ext = true; for (let j = i - 19; j < i; j++) if (d > 0 ? B[j].l < b.l : B[j].h > b.h) { ext = false; break; } if (!ext) continue;
        const r = b.h - b.l; if (!(r > 0)) continue; const pos = d > 0 ? (b.c - b.l) / r : (b.h - b.c) / r; const tail = d > 0 ? (Math.min(b.o, b.c) - b.l) / r : (b.h - Math.max(b.o, b.c)) / r; const body = Math.abs(b.c - b.o) / r;
        let q = null; if ((b.c - b.o) * d > 0 && pos >= 0.75 && tail >= 1 / 3 && body >= 1 / 3) q = 'strong'; else if (pos >= 0.4 && pos <= 0.6) q = 'weak';
        if (q) { push('B7', i, enter(B, i, d, d > 0 ? b.h : b.l, a), { q, side: d }); break; } } }
    return ev; };
})();
