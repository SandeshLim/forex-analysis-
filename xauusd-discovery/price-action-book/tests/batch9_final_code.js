// Batch 9: every remaining testable claim. Protocol: tests/batch9_final_protocol.md.
// Browser (or Node) JavaScript, self-contained. Input: 15m bars {t,o,h,l,c} in UTC seconds. No orders are placed.
(function (G) {
  const BB = (G.__BB = G.__BB || {});
  const part = (tz) => { const f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short' });
    return (t) => { const p = {}; for (const x of f.formatToParts(new Date(t * 1000))) p[x.type] = x.value; return { y: +p.year, mo: +p.month, d: +p.day, h: +p.hour, mi: +p.minute, wd: p.weekday }; }; };
  const ukP = part('Europe/London'), nyP = part('America/New_York');
  const dayNum = (y, mo, d) => Math.floor(Date.UTC(y, mo - 1, d) / 86400000);
  BB.dayNum = dayNum;
  // annotate bars once with UK and NY clock fields and the trading-day key (day ends 17:00 New York)
  BB.annotate = function (B) { for (const b of B) { if (b.k !== undefined) continue; const u = ukP(b.t), n = nyP(b.t); b.uh = u.h; b.um = u.mi; b.nh = n.h; b.nm = n.mi; b.nwd = n.wd; b.nd = n.d;
      b.k = dayNum(n.y, n.mo, n.d) + (n.h >= 17 ? 1 : 0); } return B; };
  BB.prep = function (B) { const n = B.length, atr = new Array(n).fill(NaN), ema = new Array(n), ab = new Array(n).fill(0), be = new Array(n).fill(0); let e = B[0].c; const k = 2 / 21;
    for (let i = 0; i < n; i++) { e = i ? B[i].c * k + e * (1 - k) : B[i].c; ema[i] = e;
      if (i >= 14) { let s = 0; for (let j = i - 13; j <= i; j++) { const p = B[j - 1].c; s += Math.max(B[j].h - B[j].l, Math.abs(B[j].h - p), Math.abs(B[j].l - p)); } atr[i] = s / 14; }
      ab[i] = B[i].c > ema[i] ? (i ? ab[i - 1] : 0) + 1 : 0; be[i] = B[i].c < ema[i] ? (i ? be[i - 1] : 0) + 1 : 0; }
    return { atr, ema, ab, be }; };
  const tbd = (b, d) => b.h > b.l && (b.c - b.o) * d > 0 && Math.abs(b.c - b.o) >= 0.5 * (b.h - b.l);
  const side = (X, i, d) => (d > 0 ? X.ab[i] : X.be[i]);
  function res(B, i, T, S) { const up = T > S; for (; i < B.length; i++) { const b = B[i]; const hT = up ? b.h >= T : b.l <= T, hS = up ? b.l <= S : b.h >= S;
      if (hT && hS) return { hit: 0.5, end: i }; if (hT) return { hit: 1, end: i }; if (hS) return { hit: 0, end: i }; } return null; }
  // ±1 ATR from the close of bar i in direction d; p0 = 0.5
  function ev(B, X, i, d, extra) { const a = X.atr[i]; if (!(a > 0)) return null; const P = B[i].c; const r = res(B, i + 1, P + d * a, P - d * a); return r ? Object.assign({ t: B[i].t, day: B[i].k, hit: r.hit, p0: 0.5, end: r.end, d }, extra || {}) : null; }
  const inR = (B, i, t0, t1) => B[i].t >= t0 && B[i].t < t1;

  // ---------- excess tests ----------
  BB.m06a = function (B, X, t0, t1) { const out = []; let busy = -1;
    for (let i = 13; i < B.length - 1; i++) { if (i <= busy || !inR(B, i, t0, t1)) continue;
      for (const d of [1, -1]) { if (side(X, i - 3, d) < 10) continue; const ok = (j) => tbd(B[j], d) && (B[j].c - B[j - 1].c) * d > 0 && B[j].h - B[j].l < 2 * X.atr[j - 1];
        if (!(ok(i) && ok(i - 1) && ok(i - 2)) || ok(i - 3)) continue; const r = ev(B, X, i, d); if (r) { out.push(r); busy = Math.min(r.end, i + 20); } break; } }
    return out; };
  BB.m06c = function (B, X, t0, t1) { const out = []; let busy = -1;
    for (let i = 15; i < B.length - 1; i++) { if (i <= busy || !inR(B, i, t0, t1)) continue; const b = B[i], a = X.atr[i - 1];
      for (const d of [1, -1]) { if (side(X, i - 1, d) < 10 || !tbd(b, d) || b.h - b.l < 2 * a || Math.abs(b.c - b.o) < 0.7 * (b.h - b.l) || (b.c - B[i - 1].c) * d <= 0) continue;
        const r = ev(B, X, i, d); if (r) { out.push(r); busy = Math.min(r.end, i + 20); } break; } }
    return out; };
  BB.m13a = function (B, X, t0, t1) { const out = []; const busy = { s: -1, w: -1 };
    for (let i = 15; i < B.length - 1; i++) { if (!inR(B, i, t0, t1)) continue; const b = B[i], a = X.atr[i]; if (!(a > 0)) continue;
      for (const d of [1, -1]) { if ((X.ema[i - 1] - X.ema[i - 11]) * d <= 0) continue; let cnt = 0; for (let j = i - 12; j < i; j++) if ((B[j].c - X.ema[j]) * d > 0) cnt++; if (cnt < 10) continue;
        const pb = (j) => (d > 0 ? B[j].l < B[j - 1].l : B[j].h > B[j - 1].h); if (!(pb(i - 1) && pb(i - 2))) continue; if ((b.c - b.o) * d <= 0) continue;
        const rg = b.h - b.l; if (!(rg > 0)) continue; const body = Math.abs(b.c - b.o) / rg, pos = d > 0 ? (b.c - b.l) / rg : (b.h - b.c) / rg;
        const q = body >= 0.6 && pos >= 0.8 && rg >= 0.8 * a ? 's' : body <= 0.3 || pos < 0.5 ? 'w' : null; if (!q || i <= busy[q]) continue;
        const r = ev(B, X, i, d, { q }); if (r) { out.push(r); busy[q] = Math.min(r.end, i + 20); } break; } }
    return out; };
  BB.b5 = function (B, X, t0, t1) { const out = []; let busy = -1;
    for (let i = 16; i < B.length - 1; i++) { if (i <= busy || !inR(B, i, t0, t1)) continue; const a = X.atr[i]; if (!(a > 0)) continue;
      for (const d of [1, -1]) { const ok = (j) => tbd(B[j], d) && (B[j].c - B[j - 1].c) * d > 0; if (!(ok(i - 1) && ok(i - 2))) continue;
        const eq = d > 0 ? Math.abs(B[i].l - B[i - 1].l) <= 0.05 * a : Math.abs(B[i].h - B[i - 1].h) <= 0.05 * a; if (!eq) continue;
        const r = ev(B, X, i, d); if (r) { out.push(r); busy = Math.min(r.end, i + 20); } break; } }
    return out; };
  BB.z10 = function (B, X, t0, t1) { const out = []; let busy = -1;
    for (let j = 31; j < B.length - 12; j++) { if (j <= busy) continue;
      for (const d of [1, -1]) { if (side(X, j - 1, d) < 20) continue; let ext = d > 0 ? 1e12 : -1e12; for (let q = j - 10; q < j; q++) ext = d > 0 ? Math.min(ext, B[q].l) : Math.max(ext, B[q].h);
        if (d > 0 ? B[j].c >= ext : B[j].c <= ext) continue;
        for (let k = j + 1; k <= j + 10; k++) { const b = B[k], rg = b.h - b.l, a = X.atr[k]; if (!(rg > 0 && a > 0)) continue; const pos = d > 0 ? (b.c - b.l) / rg : (b.h - b.c) / rg;
          if (tbd(b, -d) && Math.abs(b.c - b.o) >= 0.6 * rg && pos <= 0.2 && rg >= a) { if (inR(B, k, t0, t1)) { const r = ev(B, X, k, -d); if (r) { out.push(r); busy = Math.min(r.end, k + 20); } } break; } }
        break; } }
    return out; };
  BB.t121 = function (B, X, t0, t1) { const out = []; const idx = new Map(B.map((b, i) => [b.t, i])); const firstFri = new Set();
    for (const b of B) if (b.nwd === 'Fri' && b.nd <= 7) firstFri.add(b.k);
    for (let i = 1; i < B.length - 2; i++) { const b = B[i]; if (b.nh !== 8 || b.nm !== 30 || !inR(B, i, t0, t1)) continue; if (!(b.nwd === 'Thu' || (b.nwd === 'Fri' && firstFri.has(b.k)))) continue;
      const n2 = B[i + 1]; if (n2.t !== b.t + 900) continue; const a = X.atr[i - 1]; if (!(a > 0)) continue;
      const d1 = Math.sign(b.c - b.o), d2 = Math.sign(n2.c - b.o); if (!d1 || !d2) continue;
      const r1 = res(B, i + 1, b.c + d1 * a, b.c - d1 * a), r2 = res(B, i + 2, n2.c + d2 * a, n2.c - d2 * a); if (!r1 || !r2) continue;
      out.push({ t: b.t, day: b.k, imm: r1.hit, wait: r2.hit, nfp: b.nwd === 'Fri' }); }
    return out; };

  // ---------- frequency tests (statistic on a day table; compared with sign-flip replicates) ----------
  BB.dayTable = function (B) { const by = new Map(); B.forEach((b, i) => { const g = by.get(b.k) || []; g.push(i); by.set(b.k, g); }); return by; };
  BB.m13b = function (B, t0, t1) { const by = BB.dayTable(B); let n = 0, c = 0;
    for (const [k, g] of by) { if (g.length < 80 || !inR(B, g[0], t0, t1)) continue; const o = B[g[0]].o, cl = B[g[g.length - 1]].c; let hi = -1e12, lo = 1e12, big = g[0];
      for (const i of g) { hi = Math.max(hi, B[i].h); lo = Math.min(lo, B[i].l); if (B[i].h - B[i].l > B[big].h - B[big].l) big = i; }
      const net = cl - o; if (Math.abs(net) < 0.6 * (hi - lo)) continue; n++; if ((B[big].c - B[big].o) * net < 0) c++; }
    return { n, v: n ? c / n : NaN }; };
  BB.nyWin = function (B, g, h0, n) { const w = g.filter((i) => B[i].uh >= h0 && B[i].uh < h0 + n / 4); return w.length === n ? w : null; };
  BB.m13c = function (B, t0, t1) { const by = BB.dayTable(B); const keys = [...by.keys()].sort((a, b) => a - b); const rows = []; const rg = (A) => Math.max(...A.map((i) => B[i].h)) - Math.min(...A.map((i) => B[i].l));
    for (let q = 15; q < keys.length; q++) { const g = by.get(keys[q]); if (!inR(B, g[0], t0, t1)) continue; const prev = keys.slice(q - 14, q).map((k) => by.get(k)); if (prev.some((p) => p.length < 80)) continue;
      const adr = prev.reduce((s, p) => s + rg(p), 0) / 14; const F = BB.nyWin(B, g, 13, 4), N = BB.nyWin(B, g, 13, 16); if (!F || !N) continue;
      const R = rg(N); rows.push({ f: rg(F) / adr, tr: Math.abs(B[N[15]].c - B[N[0]].o) >= 0.6 * R ? 1 : 0 }); }
    if (rows.length < 30) return { n: rows.length, v: NaN }; const s = rows.map((r) => r.f).sort((a, b) => a - b), c1 = s[Math.floor(s.length / 3)], c2 = s[Math.floor((2 * s.length) / 3)];
    const lo = rows.filter((r) => r.f < c1), hi = rows.filter((r) => r.f >= c2); const m = (A) => A.reduce((x, r) => x + r.tr, 0) / A.length;
    return { n: rows.length, v: m(lo) - m(hi), lo: m(lo), hi: m(hi) }; };
  BB.m22 = function (B, t0, t1, cut) { const by = BB.dayTable(B); const rows = [];
    for (const [k, g] of by) { if (!inR(B, g[0], t0, t1)) continue; const W = BB.nyWin(B, g, 15, 4), L = BB.nyWin(B, g, 16, 4); if (!W || !L) continue; const a = BB._atr ? BB._atr[W[0] - 1] : NaN;
      const hi = Math.max(...W.map((i) => B[i].h)), lo = Math.min(...W.map((i) => B[i].l)); rows.push({ r: (hi - lo) / a, x: L.some((i) => B[i].h > hi || B[i].l < lo) ? 1 : 0 }); }
    const ok = rows.filter((r) => isFinite(r.r)); const s = ok.map((r) => r.r).sort((a, b) => a - b); const c = cut !== undefined ? cut : s[Math.floor(0.1 * s.length)];
    const sm = ok.filter((r) => r.r <= c); return { n: sm.length, v: sm.length ? sm.reduce((x, r) => x + r.x, 0) / sm.length : NaN, cut: c }; };
  BB.lc = function (B, t0, t1) { const by = BB.dayTable(B); let n = 0, c = 0;
    for (const [k, g] of by) { if (!inR(B, g[0], t0, t1)) continue; const D = g.filter((i) => (B[i].nh > 9 || (B[i].nh === 9 && B[i].nm >= 30)) && B[i].nh < 14), W = g.filter((i) => B[i].nh === 14);
      if (D.length < 18 || W.length !== 4) continue; const net = B[D[D.length - 1]].c - B[D[0]].o, hi = Math.max(...D.map((i) => B[i].h)), lo = Math.min(...D.map((i) => B[i].l));
      if (Math.abs(net) < 0.5 * (hi - lo)) continue; const wn = B[W[3]].c - B[W[0]].o; if (!wn) continue; n++; if (wn * net < 0) c++; }
    return { n, v: n ? c / n : NaN }; };

  // ---------- nulls ----------
  BB.rng = function (seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  // sign flip: each bar keeps its time and shape size; direction randomised; path rebuilt from the first open
  BB.flip = function (B, seed) { const R = BB.rng(seed); let p = B[0].o; return B.map((b) => { const s = R() < 0.5 ? 1 : -1; const up = b.h - b.o, dn = b.o - b.l, body = b.c - b.o;
      const o = p, h = s > 0 ? o + up : o + dn, l = s > 0 ? o - dn : o - up, c = o + s * body; p = c; return { t: b.t, o, h, l, c, uh: b.uh, um: b.um, nh: b.nh, nm: b.nm, nwd: b.nwd, nd: b.nd, k: b.k }; }); };
  BB.freq = function (B, t0, t1, K, seed) { const X = BB.prep(B); BB._atr = X.atr; const real = { m13b: BB.m13b(B, t0, t1), m13c: BB.m13c(B, t0, t1), m22: BB.m22(B, t0, t1), lc: BB.lc(B, t0, t1) };
    const nul = { m13b: [], m13c: [], m22: [], lc: [] };
    for (let r = 0; r < (K || 200); r++) { const F = BB.flip(B, (seed || 1) * 1000 + r); BB._atr = BB.prep(F).atr; nul.m13b.push(BB.m13b(F, t0, t1).v); nul.m13c.push(BB.m13c(F, t0, t1).v); nul.m22.push(BB.m22(F, t0, t1, real.m22.cut).v); nul.lc.push(BB.lc(F, t0, t1).v); }
    const o = {}; for (const k in real) { const a = nul[k].filter(isFinite), m = a.reduce((s, x) => s + x, 0) / a.length; const d = real[k].v - m; o[k] = { n: real[k].n, real: +real[k].v.toFixed(3), nullMean: +m.toFixed(3), diff: +d.toFixed(3), p: +(a.filter((x) => Math.abs(x - m) >= Math.abs(d)).length / a.length).toFixed(3) }; }
    return o; };
  // excess-test bootstrap (day blocks)
  BB.bs = function (items, stat, reps, seed) { const R = BB.rng(seed || 11); const by = new Map(); for (const x of items) { const a = by.get(x.day) || []; a.push(x); by.set(x.day, a); } const ds = [...by.values()], est = stat(items); if (!isFinite(est)) return { est: null, n: items.length };
    const v = []; for (let r = 0; r < (reps || 10000); r++) { const s = []; for (let q = 0; q < ds.length; q++) for (const x of ds[Math.floor(R() * ds.length)]) s.push(x); const y = stat(s); if (isFinite(y)) v.push(y); }
    v.sort((a, b) => a - b); const le = v.filter((x) => x <= 0).length / v.length, ge = v.filter((x) => x >= 0).length / v.length;
    return { n: items.length, est: +est.toFixed(3), ci: [+v[Math.floor(0.05 * v.length)].toFixed(3), +v[Math.floor(0.95 * v.length)].toFixed(3)], p: +Math.min(1, 2 * Math.min(le, ge)).toFixed(4) }; };
  const ex = (a) => (a.length ? a.reduce((s, x) => s + x.hit - x.p0, 0) / a.length : NaN);
  BB.ex = ex;
  BB.excess = function (B, t0, t1, reps) { const X = BB.prep(B); const E = { m06a: BB.m06a(B, X, t0, t1), m06c: BB.m06c(B, X, t0, t1), m13a: BB.m13a(B, X, t0, t1), b5: BB.b5(B, X, t0, t1), z10: BB.z10(B, X, t0, t1), t121: BB.t121(B, X, t0, t1) };
    const o = { M06a: BB.bs(E.m06a, ex, reps), M06c: BB.bs(E.m06c, ex, reps), M13a: BB.bs(E.m13a, (a) => ex(a.filter((x) => x.q === 's')) - ex(a.filter((x) => x.q === 'w')), reps), B5: BB.bs(E.b5, ex, reps), Z10: BB.bs(E.z10, ex, reps),
      T121: BB.bs(E.t121, (a) => a.reduce((s, x) => s + x.wait - x.imm, 0) / a.length, reps) };
    o.info = { m13a_s: +ex(E.m13a.filter((x) => x.q === 's')).toFixed(3), m13a_w: +ex(E.m13a.filter((x) => x.q === 'w')).toFixed(3), ns: E.m13a.filter((x) => x.q === 's').length, nw: E.m13a.filter((x) => x.q === 'w').length,
      t121_imm: +(E.t121.reduce((s, x) => s + x.imm, 0) / E.t121.length - 0.5).toFixed(3), t121_wait: +(E.t121.reduce((s, x) => s + x.wait, 0) / E.t121.length - 0.5).toFixed(3) };
    BB.lastE = E; return o; };
})(typeof window !== 'undefined' ? window : globalThis);
