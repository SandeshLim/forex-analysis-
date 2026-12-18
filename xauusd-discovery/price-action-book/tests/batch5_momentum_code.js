// Batch 5: M19 follow-through days, M11 20-gap-bar, M18 first-bar breakout (browser JavaScript).
// Protocol: tests/batch5_momentum_protocol.md. Needs window.__B1.util, __B3.prep. No orders are placed.
(function () {
  const B7 = (window.__B7 = window.__B7 || {}); const U = window.__B1.util;
  function resolve(B, i, P, T, S) { const up = T > P; for (; i < B.length; i++) { const b = B[i]; const hT = up ? b.h >= T : b.l <= T, hS = up ? b.l <= S : b.h >= S; if (hS && hT) return 0.5; if (hS) return 0; if (hT) return 1; } return null; }
  const p0 = (P, T, S) => Math.abs(P - S) / (Math.abs(P - T) + Math.abs(P - S));
  B7.m19 = function (Dy) { const out = [];
    for (let i = 15; i < Dy.length - 1; i++) { let adr = 0; for (let q = i - 14; q < i; q++) adr += Dy[q].h - Dy[q].l; adr /= 14; const b = Dy[i], n = Dy[i + 1];
      const rng = b.h - b.l, body = b.c - b.o; const d = body > 0 ? 1 : -1; const nxt = n.c > n.o ? 1 : n.c < n.o ? -1 : 0;
      out.push({ t: b.t, day: U.tdKey(b.t + 6 * 3600), strong: rng >= adr && Math.abs(body) >= 0.7 * rng ? 1 : 0, d, nxt }); }
    return out; };
  B7.m11 = function (B, X) { const out = [];
    for (const d of [1, -1]) { let run = 0, ext = d > 0 ? -1e9 : 1e9;
      for (let i = 1; i < B.length; i++) { const b = B[i], e = X.ema[i];
        const away = d > 0 ? b.l > e : b.h < e;
        if (away) { run++; ext = d > 0 ? Math.max(ext, b.h) : Math.min(ext, b.l); continue; }
        if (run >= 20 && X.atr[i] > 0) { const P = b.c, T = ext, S = e - d * X.atr[i];
          if ((P - S) * d <= 0) out.push({ t: b.t, day: U.tdKey(b.t), hit: 0, p0: 0, side: d });
          else if ((T - P) * d <= 0) out.push({ t: b.t, day: U.tdKey(b.t), hit: 1, p0: 1, side: d });
          else out.push({ t: b.t, day: U.tdKey(b.t), hit: resolve(B, i + 1, P, T, S), p0: p0(P, T, S), side: d }); }
        run = 0; ext = d > 0 ? -1e9 : 1e9; } }
    return out.filter((e) => typeof e.hit === 'number'); };
  B7.m18 = function (M, t0, t1, which) { const out = []; // which: [[hour, minute, label], ...]
    const atr = (i) => { let s = 0; for (let j = i - 14; j < i; j++) { const p = M[j - 1].c; s += Math.max(M[j].h - M[j].l, Math.abs(M[j].h - p), Math.abs(M[j].l - p)); } return s / 14; };
    for (let i = 20; i < M.length; i++) { const b = M[i]; if (b.t < t0 || b.t >= t1) continue; const p = U.uk(b.t); if (p.wd === 0 || p.wd === 6) continue;
      const w = which.find(([h, m]) => p.h === h && p.mi === m); if (!w) continue; const endH = w[3];
      const rng = b.h - b.l, body = b.c - b.o; if (!(rng > 0) || Math.abs(body) < 0.6 * rng || rng < atr(i)) continue; const d = body > 0 ? 1 : -1;
      let j = i + 1, brk = -1; for (; j < M.length; j++) { const q = U.uk(M[j].t); if (q.h >= endH || q.d !== p.d) break; if (d > 0 ? M[j].h > b.h : M[j].l < b.l) { brk = j; break; } }
      if (brk < 0) continue; const P = d > 0 ? b.h : b.l, T = P + d * rng, S = d > 0 ? b.l : b.h; const x = M[brk];
      // the break bar itself: if it also reaches S or T, it counts as a tie (unknown order) or as a resolution
      const hT = d > 0 ? x.h >= T : x.l <= T, hS = d > 0 ? x.l <= S : x.h >= S; let hit;
      if (hT && hS) hit = 0.5; else if (hS) hit = 0.5; else if (hT) hit = 0.5; else hit = resolve(M, brk + 1, P, T, S);
      if (hit === null) continue; out.push({ t: b.t, day: U.tdKey(b.t), lab: w[2], hit, p0: 0.5, d }); }
    return out; };
})();
