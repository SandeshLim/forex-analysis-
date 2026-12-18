// Batch 3: the book's core trend claims (browser JavaScript). Protocol: tests/batch3_core_protocol.md.
// Needs window.__B1.util and window.__B2 (excess, diff, rng). Bars: {t,o,h,l,c}. No orders are placed.
(function () {
  const B3 = (window.__B3 = window.__B3 || {}); const U = window.__B1.util;
  function prep(B) { const n = B.length, atr = new Array(n).fill(NaN), ema = new Array(n).fill(NaN); let e = B[0].c; const k = 2 / 21;
    for (let i = 0; i < n; i++) { e = i ? B[i].c * k + e * (1 - k) : B[i].c; ema[i] = e;
      if (i >= 14) { let s = 0; for (let j = i - 13; j <= i; j++) { const p = B[j - 1].c; s += Math.max(B[j].h - B[j].l, Math.abs(B[j].h - p), Math.abs(B[j].l - p)); } atr[i] = s / 14; } }
    const above = new Array(n).fill(0), below = new Array(n).fill(0);
    for (let i = 0; i < n; i++) { above[i] = B[i].c > ema[i] ? (i ? above[i - 1] : 0) + 1 : 0; below[i] = B[i].c < ema[i] ? (i ? below[i - 1] : 0) + 1 : 0; }
    return { atr, ema, above, below }; }
  const tb = (b) => Math.abs(b.c - b.o) >= 0.5 * (b.h - b.l) && b.h > b.l;
  function resolve(B, i, P, T, S) { const up = T > P; for (; i < B.length; i++) { const b = B[i];
      const hT = up ? b.h >= T : b.l <= T, hS = up ? b.l <= S : b.h >= S; if (hS && hT) return 0.5; if (hS) return 0; if (hT) return 1; } return null; }
  const p0 = (P, T, S) => Math.abs(P - S) / (Math.abs(P - T) + Math.abs(P - S));
  const day = (t) => U.tdKey(t);
  function ev(B, i, P, T, S, extra) { const h = resolve(B, i + 1, P, T, S); return Object.assign({ t: B[i].t, day: day(B[i].t), hit: h, p0: p0(P, T, S) }, extra || {}); }

  B3.m01a = function (B, X) { const out = []; let used = -1;
    for (let i = 21; i < B.length; i++) { for (const d of [1, -1]) { const st = d > 0 ? X.above[i - 1] : X.below[i - 1]; if (st < 20) continue;
        const seg = d > 0 ? `u${i - st}` : `d${i - st}`; if (used === seg) continue; const b = B[i];
        if (!(tb(b) && (d > 0 ? b.c < b.o && b.c < B[i - 1].l : b.c > b.o && b.c > B[i - 1].h))) continue; used = seg;
        let ex = d > 0 ? -1e9 : 1e9; for (let j = i - 20; j < i; j++) ex = d > 0 ? Math.max(ex, B[j].h) : Math.min(ex, B[j].l);
        out.push(ev(B, i, b.c, ex, b.c - d * X.atr[i], { side: d })); } }
    return out; };
  B3.m01b = function (B, X) { const out = []; let lastEnd = -1;
    for (let i = 21; i < B.length; i++) { if (i - 20 <= lastEnd) continue; let hi = -1e9, lo = 1e9; for (let j = i - 20; j < i; j++) { hi = Math.max(hi, B[j].h); lo = Math.min(lo, B[j].l); }
      if (!(hi - lo <= 3 * X.atr[i - 1])) continue; const c = B[i].c; let d = 0; if (c > hi) d = 1; else if (c < lo) d = -1; if (!d) continue;
      const H = hi - lo, mid = (hi + lo) / 2, mm = d > 0 ? hi + H : lo - H; lastEnd = i;
      if ((mm - c) * d <= 0) { out.push({ t: B[i].t, day: day(B[i].t), hit: 0, p0: 0, side: d }); continue; }
      out.push(ev(B, i, c, mid, mm, { side: d })); }
    return out; };
  B3.m02 = function (B, X) { const out = []; let lastS = -9, lastR = -9;
    for (let i = 21; i < B.length; i++) { const a = X.atr[i]; if (!(a > 0)) continue; const b = B[i];
      let sp = 0; for (const d of [1, -1]) { let ok = true; for (let j = i - 2; j <= i; j++) { const x = B[j]; if (!tb(x) || (x.c - x.o) * d <= 0 || (x.c - B[j - 1].c) * d < 0.3 * X.atr[j]) { ok = false; break; } } if (ok) sp = d; }
      if (sp && i - lastS >= 5) { lastS = i; out.push(ev(B, i, b.c, b.c + sp * a, b.c - sp * a, { ph: 'spike', side: sp })); continue; }
      if (sp) continue; let hi = -1e9, lo = 1e9; for (let j = i - 19; j <= i; j++) { hi = Math.max(hi, B[j].h); lo = Math.min(lo, B[j].l); }
      if (hi - lo <= 3 * a && i - lastR >= 5 && b.c !== b.o) { lastR = i; const d = b.c > b.o ? 1 : -1; out.push(ev(B, i, b.c, b.c + d * a, b.c - d * a, { ph: 'range', side: d })); } }
    return out; };
  B3.m03 = function (B, X) { const out = [];
    for (let i = 21; i < B.length; i++) { for (const d of [1, -1]) { const st = d > 0 ? X.above[i - 1] : X.below[i - 1]; if (st < 20) continue;
        if (!(d > 0 ? B[i].c < X.ema[i] : B[i].c > X.ema[i])) continue;
        let th = d > 0 ? -1e9 : 1e9; for (let j = i - 20; j < i; j++) th = d > 0 ? Math.max(th, B[j].h) : Math.min(th, B[j].l);
        let ext = d > 0 ? B[i].l : B[i].h, bb = -1;
        for (let j = i + 1; j < Math.min(B.length, i + 21); j++) { if (d > 0 ? B[j].c > B[j - 1].h : B[j].c < B[j - 1].l) { bb = j; break; } ext = d > 0 ? Math.min(ext, B[j].l) : Math.max(ext, B[j].h); }
        if (bb < 0) continue; const P = B[bb].c, T = ext - d * 0.1 * X.atr[bb], S = th;
        if ((P - S) * d >= 0) { out.push({ t: B[bb].t, day: day(B[bb].t), hit: 0, p0: 0, side: d }); continue; }
        out.push(ev(B, bb, P, T, S, { side: d })); } }
    return out; };
  B3.m05 = function (B, X) { const out = [];
    for (let i = 4; i < B.length - 1; i++) { for (const d of [1, -1]) {
        let run = true; for (let j = i - 3; j <= i; j++) { const x = B[j]; if (!tb(x) || (x.c - x.o) * d <= 0) { run = false; break; } } if (!run) continue;
        const nx = B[i + 1]; if (tb(nx) && (nx.c - nx.o) * d > 0) continue; // only the end of the run
        let rh = d > 0 ? -1e9 : 1e9; for (let j = i - 3; j <= i; j++) rh = d > 0 ? Math.max(rh, B[j].h) : Math.min(rh, B[j].l);
        let f = -1; for (let j = i + 1; j < Math.min(B.length, i + 20); j++) if (d > 0 ? B[j].c < B[j - 1].l : B[j].c > B[j - 1].h) { f = j; break; }
        if (f < 0 || !(X.atr[f] > 0)) continue; const e1 = B[f].c, a1 = X.atr[f];
        out.push(ev(B, f, e1, e1 - d * a1, e1 + d * a1, { which: 1, side: -d }));
        let failed = false;
        for (let j = f + 1; j < Math.min(B.length, f + 11); j++) { if (!failed) { if (d > 0 ? B[j].h > rh : B[j].l < rh) failed = true; continue; }
          if (d > 0 ? B[j].c < B[j - 1].l : B[j].c > B[j - 1].h) { const e2 = B[j].c, a2 = X.atr[j]; out.push(ev(B, j, e2, e2 - d * a2, e2 + d * a2, { which: 2, side: -d })); break; } } } }
    return out; };
  B3.prep = prep;
})();
