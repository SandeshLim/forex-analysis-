// FE9 Polaris Session Probability Atlas — discovery measurement code (browser or Node).
// Sessions in New York time, exactly as FE9 Polaris Christmas Edition v2.1: Asia 20:00–02:00, London 03:00–07:00, NY 08:00–12:00.
// Trading day = 17:00 New York to 17:00 New York. Input: 1m bars {t,o,h,l,c,v} (UTC seconds). No orders; raw bars stay in memory.
(function (G) {
  const PX = (G.__PX = G.__PX || {});
  function nthSun(y, m, n) { const wd = new Date(Date.UTC(y, m, 1)).getUTCDay(); return 1 + ((7 - wd) % 7) + 7 * (n - 1); }
  function nyOff(t) { const y = new Date(t * 1000).getUTCFullYear(); const s = Date.UTC(y, 2, nthSun(y, 2, 2), 7) / 1000, e = Date.UTC(y, 10, nthSun(y, 10, 1), 6) / 1000; return t >= s && t < e ? -4 * 3600 : -5 * 3600; }
  PX.nyOff = nyOff;
  // annotate: m = New York minute of day, k = trading-day key (NY date of the session's end), seg = session code
  PX.annotate = function (B) { for (const b of B) { const lt = b.t + nyOff(b.t), d = Math.floor(lt / 86400), m = Math.floor((lt % 86400) / 60);
      b.m = m; b.k = d + (m >= 1020 ? 1 : 0); b.wd = new Date(b.k * 86400000).getUTCDay();
      b.seg = m >= 1200 || m < 120 ? 'A' : m < 180 ? 'pL' : m < 420 ? 'L' : m < 480 ? 'pN' : m < 720 ? 'N' : m < 1020 ? 'post' : 'eve'; } return B; };
  const R = (a) => { let h = -1e12, l = 1e12, ih = -1, il = -1; for (let i = 0; i < a.length; i++) { if (a[i].h > h) { h = a[i].h; ih = i; } if (a[i].l < l) { l = a[i].l; il = i; } } return { h, l, ih, il }; };
  PX.R = R;

  // ---------- one row per complete trading day ----------
  PX.days = function (B) {
    const by = new Map(); for (const b of B) { let g = by.get(b.k); if (!g) by.set(b.k, (g = [])); g.push(b); }
    const keys = [...by.keys()].sort((a, b) => a - b); const rows = []; const full = new Map();
    for (const k of keys) { const g = by.get(k); const S = { A: [], pL: [], L: [], pN: [], N: [], post: [], eve: [] }; for (const b of g) S[b.seg].push(b); full.set(k, { g, S, R: R(g) }); }
    const done = keys.filter((k) => { const f = full.get(k); return f.S.A.length >= 324 && f.S.L.length >= 216 && f.S.N.length >= 216; });
    const wk = (k) => Math.floor((k + 3) / 7); const weeks = new Map();
    for (const k of keys) { const f = full.get(k); const w = wk(k); const e = weeks.get(w) || { h: -1e12, l: 1e12, n: 0 }; e.h = Math.max(e.h, f.R.h); e.l = Math.min(e.l, f.R.l); e.n++; weeks.set(w, e); }
    for (let q = 0; q < done.length; q++) { const k = done[q], f = full.get(k), S = f.S; const pi = keys.indexOf(k) - 1; if (pi < 0) continue; const pk = keys[pi], pf = full.get(pk);
      if (pf.g.length < 1000) continue; const prev21 = done.filter((x) => x < k).slice(-21); if (prev21.length < 21) continue;
      const adr = prev21.reduce((s, x) => s + (full.get(x).R.h - full.get(x).R.l), 0) / 21; const pw = weeks.get(wk(k) - 1); if (!pw || pw.n < 4) continue;
      const A = R(S.A), L = R(S.L), N = R(S.N); const ASH = A.h, ASL = A.l, ASM = (A.h + A.l) / 2, AR = A.h - A.l, LDH = L.h, LDL = L.l, LDM = (L.h + L.l) / 2, LR = L.h - L.l, NR = N.h - N.l;
      const Ao = S.A[0].o, Ac = S.A[S.A.length - 1].c, Lo = S.L[0].o, Lc = S.L[S.L.length - 1].c, No = S.N[0].o, Nc = S.N[S.N.length - 1].c, Dc = f.g[f.g.length - 1].c;
      const PDH = pf.R.h, PDL = pf.R.l, PDM = (PDH + PDL) / 2, PWM = (pw.h + pw.l) / 2;
      const pos = (x, lo, hi) => (hi > lo ? (x - lo) / (hi - lo) : 0.5);
      // London vs Asia
      const lH = LDH > ASH, lL = LDL < ASL; const lcat = lH && lL ? 'both' : lH ? 'ASH' : lL ? 'ASL' : 'inside';
      // first-touch order and ASM break inside London
      let firstExt = null, asmBroken = false, asmThenExt = null; const side0 = Lo >= ASM ? 1 : -1;
      for (const b of S.L) { if (!asmBroken && (side0 > 0 ? b.l < ASM : b.h > ASM)) asmBroken = true; if (firstExt === null) { const h = b.h > ASH, l = b.l < ASL; if (h && l) firstExt = 'amb'; else if (h) firstExt = 'ASH'; else if (l) firstExt = 'ASL'; }
        if (asmBroken && asmThenExt === null) { if (side0 > 0 && b.l < ASL) asmThenExt = 'farSide'; if (side0 < 0 && b.h > ASH) asmThenExt = 'farSide'; } }
      // NY vs London
      const nH = N.h > LDH, nL = N.l < LDL; const ncat = nH && nL ? 'both' : nH ? 'LDH' : nL ? 'LDL' : 'inside';
      let nyFirst = null; for (const b of S.N) { const h = b.h > LDH, l = b.l < LDL; if (h && l) { nyFirst = 'amb'; break; } if (h) { nyFirst = 'LDH'; break; } if (l) { nyFirst = 'LDL'; break; } }
      // between sessions
      const pL = S.pL.length ? R(S.pL) : null, pN = S.pN.length ? R(S.pN) : null;
      const rest = [...S.N, ...S.post]; const RR = rest.length ? R(rest) : { h: -1e12, l: 1e12 };
      rows.push({ k, wd: f.g[0].wd, adr, AR, LR, NR, ASH, ASL, ASM, LDH, LDL, LDM,
        aDir: Math.sign(Ac - Ao), aOpenPos: pos(Ao, ASL, ASH), aClosePos: pos(Ac, ASL, ASH), aHfirst: A.ih < A.il, aAbovePDM: Ac > PDM, aAbovePWM: Ac > PWM, aRangeADR: AR / adr,
        lcat, lAccept: lcat === 'ASH' ? Lc > ASH : lcat === 'ASL' ? Lc < ASL : null, lcBack: lcat === 'ASH' ? Lc < ASM : lcat === 'ASL' ? Lc > ASM : null, lFirst: firstExt,
        lAboveASM: L.l > ASM, lBelowASM: L.h < ASM, lAboveASH: L.l > ASH, lBelowASL: L.h < ASL, asmBroken, asmFar: asmThenExt === 'farSide', lDir: Math.sign(Lc - Lo), lcPos: pos(Lc, ASL, ASH), LA: AR > 0 ? LR / AR : NaN,
        ncat, nyFirst, nDir: Math.sign(Nc - No), NL: LR > 0 ? NR / LR : NaN, NA: AR > 0 ? NR / AR : NaN, nExpand: NR > LR,
        restOppAsia: lcat === 'ASH' ? RR.l < ASL : lcat === 'ASL' ? RR.h > ASH : null, restBackToBroken: lcat === 'ASH' ? RR.l <= ASH : lcat === 'ASL' ? RR.h >= ASL : null,
        pLsweepH: pL ? pL.h > ASH : null, pLsweepL: pL ? pL.l < ASL : null, pNsweepH: pN ? pN.h > LDH : null, pNsweepL: pN ? pN.l < LDL : null,
        dDir: Math.sign(Dc - Ao), dcAboveASM: Dc > ASM, LRadr: LR / adr, NRadr: NR / adr });
    }
    return rows;
  };

  // ---------- tables: every entry is {n, p} (a share) ----------
  const sh = (a, f) => ({ n: a.length, p: a.length ? a.filter(f).length / a.length : NaN });
  PX.tables = function (rows) { const T = {};
    // 4. Asia
    T['Asia bullish (close > open)'] = sh(rows, (r) => r.aDir > 0); T['Asia high formed before Asia low'] = sh(rows, (r) => r.aHfirst);
    for (const [q, lo, hi] of [[1, 0, 0.25], [2, 0.25, 0.5], [3, 0.5, 0.75], [4, 0.75, 1.01]]) { const a = rows.filter((r) => r.aClosePos >= lo && r.aClosePos < hi); T[`Asia close in Q${q}: share of days`] = { n: rows.length, p: a.length / rows.length };
      T[`Asia close Q${q} → London takes ASH (only)`] = sh(a, (r) => r.lcat === 'ASH'); T[`Asia close Q${q} → London takes ASL (only)`] = sh(a, (r) => r.lcat === 'ASL'); }
    // 5. London vs Asia
    for (const c of ['ASH', 'ASL', 'both', 'inside']) T[`London: ${c === 'inside' ? 'stays inside Asia' : c === 'both' ? 'takes both Asian extremes' : 'takes ' + c + ' only'}`] = sh(rows, (r) => r.lcat === c);
    const tH = rows.filter((r) => r.lcat === 'ASH'), tL = rows.filter((r) => r.lcat === 'ASL');
    T['London takes ASH → continues (London closes above ASH)'] = sh(tH, (r) => r.lAccept); T['London takes ASH → reverses (London closes below ASM)'] = sh(tH, (r) => r.lcBack);
    T['London takes ASL → continues (closes below ASL)'] = sh(tL, (r) => r.lAccept); T['London takes ASL → reverses (closes above ASM)'] = sh(tL, (r) => r.lcBack);
    const br = rows.filter((r) => r.asmBroken); T['London breaks ASM → then reaches the far Asian extreme'] = sh(br, (r) => r.asmFar);
    T['London whole range above ASM'] = sh(rows, (r) => r.lAboveASM); T['London whole range below ASM'] = sh(rows, (r) => r.lBelowASM);
    T['London whole range above ASH'] = sh(rows, (r) => r.lAboveASH); T['London whole range below ASL'] = sh(rows, (r) => r.lBelowASL);
    // 6. NY vs London
    for (const c of ['LDH', 'LDL', 'both', 'inside']) T[`NY: ${c === 'inside' ? 'stays inside London' : c === 'both' ? 'takes both London extremes' : 'takes ' + c + ' only'}`] = sh(rows, (r) => r.ncat === c);
    T['NY reverses London direction'] = sh(rows.filter((r) => r.lDir && r.nDir), (r) => r.nDir === -r.lDir);
    const agree = rows.filter((r) => r.aDir && r.aDir === r.lDir && r.nDir); T['NY continues when Asia and London agree'] = sh(agree, (r) => r.nDir === r.aDir);
    const acc = rows.filter((r) => r.lAccept === true); T['After London accepts beyond an Asian extreme: rest of day reaches the opposite Asian extreme'] = sh(acc, (r) => r.restOppAsia);
    T['After London accepts: rest of day returns to the broken Asian level'] = sh(acc, (r) => r.restBackToBroken);
    const rej = rows.filter((r) => r.lAccept === false); T['After London sweeps and closes back inside: rest of day reaches the opposite Asian extreme'] = sh(rej, (r) => r.restOppAsia);
    for (const [nm, f] of [['London range below ASM', (r) => r.lBelowASM], ['London range above ASM', (r) => r.lAboveASM], ['London closes below ASL', (r) => r.lcat !== 'both' && r.lcPos < 0], ['London closes above ASH', (r) => r.lcat !== 'both' && r.lcPos > 1]]) {
      const a = rows.filter(f); T[`${nm} → NY closes up`] = sh(a.filter((r) => r.nDir), (r) => r.nDir > 0); }
    // 7. compression
    for (const [nm, lo, hi] of [['<25%', 0, 0.25], ['25–50%', 0.25, 0.5], ['50–75%', 0.5, 0.75], ['75–100%', 0.75, 1], ['>100%', 1, 1e9]]) { const a = rows.filter((r) => r.LA >= lo && r.LA < hi);
      T[`London/Asia ${nm}: share of days`] = { n: rows.length, p: a.length / rows.length }; T[`London/Asia ${nm} → NY range > London range`] = sh(a, (r) => r.nExpand);
      T[`London/Asia ${nm} → NY takes both London extremes`] = sh(a, (r) => r.ncat === 'both'); T[`London/Asia ${nm} → NY reverses London direction`] = sh(a.filter((r) => r.lDir && r.nDir), (r) => r.nDir === -r.lDir); }
    // 10. between sessions
    T['Pre-London (02–03 NY) sweeps ASH'] = sh(rows, (r) => r.pLsweepH); T['Pre-London sweeps ASL'] = sh(rows, (r) => r.pLsweepL);
    T['Pre-NY (07–08 NY) sweeps LDH'] = sh(rows, (r) => r.pNsweepH); T['Pre-NY sweeps LDL'] = sh(rows, (r) => r.pNsweepL);
    return T; };
  PX.medians = function (rows) { const md = (a) => { const s = a.filter(isFinite).sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : NaN; };
    return { 'London ÷ Asia range': md(rows.map((r) => r.LA)), 'NY ÷ London range': md(rows.map((r) => r.NL)), 'NY ÷ Asia range': md(rows.map((r) => r.NA)), 'Asia % ADR': md(rows.map((r) => r.aRangeADR)), 'London % ADR': md(rows.map((r) => r.LRadr)), 'NY % ADR': md(rows.map((r) => r.NRadr)) }; };

  // ---------- controls ----------
  PX.rng = function (seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  PX.flip = function (B, seed) { const R2 = PX.rng(seed); let p = B[0].o; const out = new Array(B.length);
    for (let i = 0; i < B.length; i++) { const b = B[i]; const s = R2() < 0.5 ? 1 : -1, up = b.h - b.o, dn = b.o - b.l, body = b.c - b.o; const o = p, h = s > 0 ? o + up : o + dn, l = s > 0 ? o - dn : o - up, c = o + s * body; p = c;
      out[i] = { t: b.t, o, h, l, c, m: b.m, k: b.k, wd: b.wd, seg: b.seg }; } return out; };
  PX.boot = function (rows, f, reps, seed) { const R2 = PX.rng(seed || 5); const v = []; for (let r = 0; r < (reps || 2000); r++) { let n = 0, x = 0; for (let i = 0; i < rows.length; i++) { const z = rows[Math.floor(R2() * rows.length)]; const y = f(z); if (y === null || y === undefined) continue; n++; if (y) x++; } v.push(n ? x / n : NaN); }
    v.sort((a, b) => a - b); return [v[Math.floor(0.05 * v.length)], v[Math.floor(0.95 * v.length)]]; };
})(typeof window !== 'undefined' ? window : globalThis);
