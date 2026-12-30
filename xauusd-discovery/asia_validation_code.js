// Asia-range acceptance validation (asia_levels_validation_protocol.md). Definitions as in asia_levels_study_2026-12-30.md.
// Input: 15m OANDA:XAUUSD bars [{t (unix s, bar open), o,h,l,c}], chronological. UK time (GMT/BST).
// Day = 22:00 UK (prev) to 21:59 UK. Asia 00:00-06:59, London 08:00-11:59 (close = 11:45 bar), NY 13:00-16:59, rest 12:00-21:59.
// Works in the browser (window.AV) and in node (module.exports).
(function (root) {
  const lastSun = (y, m) => { const d = new Date(Date.UTC(y, m + 1, 0)); return d.getUTCDate() - d.getUTCDay(); };
  const ukOff = t => { const d = new Date(t * 1000), y = d.getUTCFullYear();
    const s = Date.UTC(y, 2, lastSun(y, 2), 1) / 1000, e = Date.UTC(y, 9, lastSun(y, 9), 1) / 1000; return (t >= s && t < e) ? 3600 : 0; };
  function days(B) {
    const D = new Map();
    for (const b of B) { const u = b.t + ukOff(b.t); const sh = u + 7200; const key = Math.floor(sh / 86400); const min = Math.floor((u % 86400) / 60);
      let d = D.get(key); if (!d) { d = { key, A: [], L: [], N: [], R: [] }; D.set(key, d); }
      if (min < 420) d.A.push(b); else if (min >= 480 && min < 720) d.L.push(b); if (min >= 780 && min < 1020) d.N.push(b); if (min >= 720 && min < 1320) d.R.push(b);
      if (min >= 1260 && min < 1320) d.close = b.c; if (min >= 705 && min < 720) d.lc = b.c; }
    const rows = [];
    for (const d of D.values()) {
      if (d.A.length < 24 || d.L.length < 14 || d.N.length < 14 || d.close == null || d.lc == null) continue;
      const AH = Math.max(...d.A.map(b => b.h)), AL = Math.min(...d.A.map(b => b.l)), AM = (AH + AL) / 2;
      const LH = Math.max(...d.L.map(b => b.h)), LL = Math.min(...d.L.map(b => b.l));
      const tH = LH > AH, tL = LL < AL; if (tH === tL) { rows.push({ key: d.key, one: false }); continue; }
      const side = tH ? 1 : -1; const ext = tH ? AH : AL, other = tH ? AL : AH;
      const acc = side * d.lc > side * ext;
      const nyDir = Math.sign(d.N[d.N.length - 1].c - d.N[0].o);
      const RH = Math.max(...d.R.map(b => b.h)), RL = Math.min(...d.R.map(b => b.l));
      rows.push({ key: d.key, one: true, side, acc, rej: !acc && side * d.lc < side * ext && (side > 0 ? d.lc <= AH && d.lc >= AL : d.lc >= AL && d.lc <= AH),
        nyRev: nyDir === -side ? 1 : 0, otherTaken: side > 0 ? (RL < other ? 1 : 0) : (RH > other ? 1 : 0),
        backAM: side * d.close < side * AM ? 1 : 0, beyond: side * d.close > side * ext ? 1 : 0, yr: new Date(d.key * 86400000).getUTCFullYear() });
    }
    return rows;
  }
  function stats(rows) {
    const S = {}; const add = (k, v) => { const a = S[k] || (S[k] = [0, 0]); a[0]++; a[1] += v; };
    for (const r of rows) { if (!r.one) continue; const sd = r.side > 0 ? 'AH' : 'AL';
      if (r.acc) { add('V1', r.otherTaken); add('V2', r.backAM); add('V1_' + sd, r.otherTaken); add('V2_' + sd, r.backAM); add('NYrev_acc', r.nyRev); add('NYrev_acc_' + sd, r.nyRev); }
      if (r.rej) { add('V3', r.nyRev); add('V3_' + sd, r.nyRev); } }
    const o = {}; for (const k in S) o[k] = { n: S[k][0], p: S[k][1] / S[k][0] }; return o;
  }
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  // Sign-flip: each bar keeps time, body size, wick sizes and the gap from the previous close; direction random (gap flips with body).
  function flip(B, R) {
    const out = []; let pc = B[0].o;
    for (let i = 0; i < B.length; i++) { const b = B[i], s = R() < 0.5 ? -1 : 1; const g = i ? b.o - B[i - 1].c : 0;
      const top = Math.max(b.o, b.c), bot = Math.min(b.o, b.c); const uw = b.h - top, lw = bot - b.l;
      const o = pc + s * g, c = o + s * (b.c - b.o); const t2 = Math.max(o, c), b2 = Math.min(o, c);
      out.push({ t: b.t, o, c, h: t2 + (s > 0 ? uw : lw), l: b2 - (s > 0 ? lw : uw) }); pc = c; }
    return out;
  }
  function run(B, copies = 200, seed = 1) {
    const real = stats(days(B)); const R = rng(seed); const nul = [];
    for (let k = 0; k < copies; k++) nul.push(stats(days(flip(B, R))));
    const res = {};
    for (const k in real) { const v = nul.map(x => x[k] ? x[k].p : NaN).filter(x => !isNaN(x)); const mu = v.reduce((a, b) => a + b, 0) / v.length;
      const d = real[k].p - mu; const lo = v.filter(x => x - mu <= d).length / v.length, two = v.filter(x => Math.abs(x - mu) >= Math.abs(d)).length / v.length;
      res[k] = { n: real[k].n, real: real[k].p, rand: mu, diff: d, pLow: lo, pTwo: two }; }
    return res;
  }
  // Holm over V1 (one-sided low), V2 (one-sided low), V3 (two-sided), alpha 0.10.
  function holm(res) { const t = [['V1', res.V1 && res.V1.pLow], ['V2', res.V2 && res.V2.pLow], ['V3', res.V3 && res.V3.pTwo]].sort((a, b) => a[1] - b[1]);
    const out = {}; let stop = false; t.forEach(([k, p], i) => { const adj = Math.min(1, p * (3 - i)); const pass = !stop && adj < 0.10; if (!pass) stop = true; out[k] = { p, adj, pass }; }); return out; }
  const api = { ukOff, days, stats, flip, run, holm, rng }; if (typeof module !== 'undefined') module.exports = api; else root.AV = api;
})(typeof window !== 'undefined' ? window : globalThis);
