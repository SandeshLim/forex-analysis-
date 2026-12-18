// Batch 4b: which side of London's first hour holds (browser JavaScript). Protocol: tests/batch4b_london_side_protocol.md.
// Needs window.__B1.util, window.__B2 (rng, excess, tstats), window.__B4 (sessions). No orders are placed.
(function () {
  const B5 = (window.__B5 = window.__B5 || {}); const B2 = window.__B2, B4 = window.__B4;
  B5.london = function (M, t0, t1, reps, seed) { const R = B2.rng(seed || 51); reps = reps || 200; const S = B4.sessions(M); const asia = new Map();
    for (const x of S) if (x.s === 'A') asia.set(x.key.slice(0, -1), x);
    const out = [];
    for (const x of S) { if (x.s !== 'L' || !(x.sadr > 0)) continue; const t = M[x.i0].t; if (t < t0 || t >= t1) continue; const bars = M.slice(x.i0, x.i1 + 1); if (bars.length < 14) continue;
      const a = asia.get(x.key.slice(0, -1)); if (!a) continue;
      let fh = -1e9, fl = 1e9; for (let i = 0; i < 4; i++) { fh = Math.max(fh, bars[i].h); fl = Math.min(fl, bars[i].l); }
      const c09 = bars[3].c, o08 = bars[0].o, rest = bars.slice(4);
      const lowHolds = rest.every((b) => b.l >= fl) ? 1 : 0, highHolds = rest.every((b) => b.h <= fh) ? 1 : 0;
      const shp = rest.map((b) => ({ h: b.h - b.o, l: b.l - b.o, c: b.c - b.o })); let nl = 0, nh = 0;
      for (let r = 0; r < reps; r++) { const q = shp.slice(); for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const tt = q[i]; q[i] = q[j]; q[j] = tt; }
        let px = c09, mn = 1e9, mx = -1e9; for (const s of q) { mn = Math.min(mn, px + s.l); mx = Math.max(mx, px + s.h); px += s.c; } if (mn >= fl) nl++; if (mx <= fh) nh++; }
      const pos = (c09 - fl) / (fh - fl || 1);
      const sweepHi = fh > a.h && fl >= a.l, sweepLo = fl < a.l && fh <= a.h;
      const rec = { day: x.day, t, sadr: x.sadr, fh, fl, c09, c12: bars[bars.length - 1].c, lowHolds, highHolds, nullLow: nl / reps, nullHigh: nh / reps, up: c09 > o08 ? 1 : c09 < o08 ? -1 : 0, pos, sweep: sweepHi ? -1 : sweepLo ? 1 : 0, rest };
      out.push(rec); }
    return out; };
  // a prediction d = +1 means "the low holds" (bullish), -1 means "the high holds"
  const item = (r, d) => ({ day: r.day, hit: d > 0 ? r.lowHolds : r.highHolds, p0: d > 0 ? r.nullLow : r.nullHigh, d, r });
  B5.rules = { P1: (r) => r.up, P2: (r) => r.sweep, P3: (r) => (r.pos >= 0.75 ? 1 : r.pos <= 0.25 ? -1 : 0) };
  B5.items = (E, rule) => E.map((r) => [r, B5.rules[rule](r)]).filter(([, d]) => d).map(([r, d]) => item(r, d));
  B5.trade = function (it) { const r = it.r, d = it.d; const E = r.c09; let st = d > 0 ? r.fl - 0.05 * r.sadr : r.fh + 0.05 * r.sadr; if (Math.abs(E - st) < 0.15 * r.sadr) st = E - d * 0.15 * r.sadr;
    const risk = Math.abs(E - st), cost = 0.6; for (const b of r.rest) if (d > 0 ? b.l <= st : b.h >= st) return (-risk - cost) / (risk + cost);
    return ((r.c12 - E) * d - cost) / (risk + cost); };
})();
