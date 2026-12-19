// Phase 9: forecasting the NY session range at 13:00 UK. Protocol: tests/phase9_range_protocol.md.
// Browser JavaScript. Input: window.__R9.H = 1H bars {t,o,h,l,c} (UTC seconds), loaded from the live chart. No orders are placed.
(function () {
  const R9 = window.__R9;
  const part = (tz) => { const f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    return (t) => { const p = {}; for (const x of f.formatToParts(new Date(t * 1000))) p[x.type] = x.value; return { y: +p.year, mo: +p.month, d: +p.day, h: +p.hour }; }; };
  const uk = part('Europe/London'), ny = part('America/New_York');
  const dayNum = (y, mo, d) => Math.floor(Date.UTC(y, mo - 1, d) / 86400000);
  R9.tdKey = (t) => { const n = ny(t); return dayNum(n.y, n.mo, n.d) + (n.h >= 17 ? 1 : 0); };   // trading day ends 17:00 New York
  R9.ukH = (t) => uk(t).h;

  // ---------- one row per trading day ----------
  R9.days = function (H) { const by = new Map();
    for (const b of H) { const k = R9.tdKey(b.t); const g = by.get(k) || []; g.push(Object.assign({ uh: R9.ukH(b.t) }, b)); by.set(k, g); }
    const keys = [...by.keys()].sort((a, b) => a - b); const rows = []; const rng = (A) => A.length ? Math.max(...A.map((b) => b.h)) - Math.min(...A.map((b) => b.l)) : NaN;
    const wk = (k) => Math.floor((k + 3) / 7);   // Monday-based week of the trading day
    const weekHL = new Map(); for (const k of keys) { const w = wk(k), g = by.get(k); const e = weekHL.get(w) || { h: -1e12, l: 1e12, n: 0 }; e.h = Math.max(e.h, ...g.map((b) => b.h)); e.l = Math.min(e.l, ...g.map((b) => b.l)); e.n++; weekHL.set(w, e); }
    const full = keys.map((k) => ({ k, g: by.get(k), r: rng(by.get(k)) }));
    for (let i = 15; i < full.length; i++) { const { k, g } = full[i]; if (g.length < 18) continue;
      const prev = full.slice(i - 14, i); if (prev.some((x) => x.g.length < 18)) continue; const adr = prev.reduce((s, x) => s + x.r, 0) / 14;
      const A = g.filter((b) => b.uh >= 0 && b.uh <= 6), L = g.filter((b) => b.uh >= 8 && b.uh <= 11), N = g.filter((b) => b.uh >= 13 && b.uh <= 16);
      const pre = g.filter((b) => b.uh <= 12 || b.uh >= 22), y1 = full[i - 1], N1 = y1.g.filter((b) => b.uh >= 13 && b.uh <= 16);
      if (A.length < 6 || L.length < 4 || N.length < 4 || N1.length < 4 || !pre.length) continue;
      const pw = weekHL.get(wk(k) - 1); if (!pw || pw.n < 4) continue; const P = pre.filter((b) => b.uh <= 12).slice(-1)[0].c;
      const dow = new Date(k * 86400000).getUTCDay(); if (dow < 1 || dow > 5) continue;
      rows.push({ k, day: k, dow, adr, y: Math.log(rng(N) / adr), nyR: rng(N) / adr,
        x: [Math.log(rng(A) / adr), Math.log(rng(L) / adr), Math.log(y1.r / adr), Math.log(rng(N1) / adr), Math.min(2, Math.min(Math.abs(P - pw.h), Math.abs(P - pw.l)) / adr), dow === 2 ? 1 : 0, dow === 3 ? 1 : 0, dow === 4 ? 1 : 0, dow === 5 ? 1 : 0] }); }
    for (let i = 0; i < rows.length; i++) { const w = rows.slice(Math.max(0, i - 20), i); rows[i].b1 = w.length === 20 ? w.reduce((s, r) => s + r.y, 0) / 20 : NaN; }
    return rows.filter((r) => isFinite(r.b1) && r.x.every(isFinite) && isFinite(r.y)); };

  // ---------- OLS fit and prediction ----------
  R9.fit = function (rows) { const p = rows[0].x.length + 1; const A = Array.from({ length: p }, () => new Array(p).fill(0)), v = new Array(p).fill(0);
    for (const r of rows) { const z = [1, ...r.x]; for (let a = 0; a < p; a++) { v[a] += z[a] * r.y; for (let b = 0; b < p; b++) A[a][b] += z[a] * z[b]; } }
    for (let c = 0; c < p; c++) { let m = c; for (let r = c + 1; r < p; r++) if (Math.abs(A[r][c]) > Math.abs(A[m][c])) m = r; [A[c], A[m]] = [A[m], A[c]]; [v[c], v[m]] = [v[m], v[c]];
      for (let r = 0; r < p; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let b = c; b < p; b++) A[r][b] -= f * A[c][b]; v[r] -= f * v[c]; } }
    return v.map((x, i) => x / A[i][i]); };
  R9.pred = (beta, rows) => rows.forEach((r) => { r.f = beta[0] + r.x.reduce((s, x, i) => s + x * beta[i + 1], 0); });

  // ---------- statistics ----------
  const rank = (a) => { const o = a.map((x, i) => [x, i]).sort((p, q) => p[0] - q[0]); const r = new Array(a.length); o.forEach((p, i) => (r[p[1]] = i)); return r; };
  R9.spear = (rows) => { const a = rank(rows.map((r) => r.f)), b = rank(rows.map((r) => r.y)); const n = a.length, ma = (n - 1) / 2; let s = 0, sa = 0, sb = 0; for (let i = 0; i < n; i++) { s += (a[i] - ma) * (b[i] - ma); sa += (a[i] - ma) ** 2; sb += (b[i] - ma) ** 2; } return s / Math.sqrt(sa * sb); };
  R9.dmse = (rows) => rows.reduce((s, r) => s + (r.y - r.f) ** 2 - (r.y - r.b1) ** 2, 0) / rows.length;
  R9.rng = function (seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  R9.boot = function (rows, stat, reps, seed) { const R = R9.rng(seed || 9); const est = stat(rows), v = []; for (let k = 0; k < (reps || 10000); k++) { const s = []; for (let i = 0; i < rows.length; i++) s.push(rows[Math.floor(R() * rows.length)]); v.push(stat(s)); }
    v.sort((a, b) => a - b); const le = v.filter((x) => x <= 0).length / v.length, ge = v.filter((x) => x >= 0).length / v.length;
    return { est: +est.toFixed(4), ci: [+v[Math.floor(0.05 * v.length)].toFixed(4), +v[Math.floor(0.95 * v.length)].toFixed(4)], p: +Math.min(1, 2 * Math.min(le, ge)).toFixed(4) }; };
  R9.terc = function (rows) { const s = rows.map((r) => r.f).sort((a, b) => a - b), c1 = s[Math.floor(s.length / 3)], c2 = s[Math.floor((2 * s.length) / 3)]; const g = [[], [], []];
    rows.forEach((r) => g[r.f < c1 ? 0 : r.f < c2 ? 1 : 2].push(r)); return g.map((a) => ({ n: a.length, nyR: +(a.reduce((s, r) => s + r.nyR, 0) / a.length).toFixed(3), ge03: +(a.filter((r) => r.nyR >= 0.3).length / a.length).toFixed(3) })); };
  R9.split = (rows, y0, m0, d0, y1, m1, d1) => rows.filter((r) => r.k >= dayNum(y0, m0, d0) && r.k <= dayNum(y1, m1, d1));

  // ---------- random-walk check: per-UK-hour constant volatility, no clustering ----------
  R9.synth = function (H, seed) { const R = R9.rng(seed); const g = () => { let u = 0, v = 0; while (!u) u = R(); while (!v) v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const byH = {}; for (const b of H) { const h = R9.ukH(b.t); (byH[h] = byH[h] || []).push(b.h - b.l); } const med = {}; for (const h in byH) { const a = byH[h].sort((p, q) => p - q); med[h] = a[Math.floor(a.length / 2)]; }
    let p = H[0].o; return H.map((b) => { const sd = med[R9.ukH(b.t)] / (1.596 * Math.sqrt(12)); let h = p, l = p, c = p; for (let k = 0; k < 12; k++) { c += sd * g(); h = Math.max(h, c); l = Math.min(l, c); } const o = { t: b.t, o: p, h, l, c }; p = c; return o; }); };
})();

// ---------- Amendment A1: log ranges in points, ln ADR as a predictor, benchmark = 20-day mean of ln NY range ----------
(function () { const R9 = window.__R9; const old = R9.days;
  R9.days2 = function (H) { const rows = old(H); for (const r of rows) { const la = Math.log(r.adr); r.ln = r.y + la; r.x2 = [r.x[0] + la, r.x[1] + la, r.x[2] + la, r.x[3] + la, la, r.x[4], r.x[5], r.x[6], r.x[7], r.x[8]]; }
    for (let i = 0; i < rows.length; i++) { const w = rows.slice(Math.max(0, i - 20), i); rows[i].bb = w.length === 20 ? w.reduce((s, q) => s + q.ln, 0) / 20 : NaN; }
    return rows.filter((r) => isFinite(r.bb)).map((r) => ({ k: r.k, day: r.day, dow: r.dow, adr: r.adr, nyR: r.nyR, y: r.ln, x: r.x2, b1: r.bb })); };
  R9.spearB = (rows) => R9.spear(rows) - R9.spear(rows.map((r) => ({ f: r.b1, y: r.y }))); })();

