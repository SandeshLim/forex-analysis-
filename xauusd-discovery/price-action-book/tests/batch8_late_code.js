// Batch 8: M04 climaxes, M07 channel start, M10 final flag, M17 small pullbacks, M20 last hour, Z7 breakout pullback.
// Protocol: tests/batch8_late_protocol.md. Browser JavaScript; needs __B1.util, __B2.rng, __B3.prep, __B9 (Batch 7). No orders are placed.
(function () {
  const BA = (window.__BA = window.__BA || {}); const U = window.__B1.util; const B9 = window.__B9;
  const tbd = (b, d) => b.h > b.l && (b.c - b.o) * d > 0 && Math.abs(b.c - b.o) >= 0.5 * (b.h - b.l);
  const mp0 = (P, T, S) => Math.abs(P - S) / (Math.abs(P - T) + Math.abs(P - S));
  function res(B, i, T, S) { const up = T > S; for (; i < B.length; i++) { const b = B[i]; const hT = up ? b.h >= T : b.l <= T, hS = up ? b.l <= S : b.h >= S;
      if (hT && hS) return { hit: 0.5, end: i }; if (hT) return { hit: 1, end: i }; if (hS) return { hit: 0, end: i }; } return null; }
  const touches = (b, L) => b.h >= L && b.l <= L;
  // event from reference bar e (P = close) with target T, mirror stop; null if invalid
  function ev1(B, e, T, extra) { const P = B[e].c; if (P === T) return null; const S = P + (P - T); if (touches(B[e], T)) return null;
    const r = res(B, e + 1, T, S); return r ? Object.assign({ t: B[e].t, day: U.tdKey(B[e].t), hit: r.hit, p0: mp0(P, T, S), end: r.end }, extra) : null; }

  // ---------- M04 ----------
  BA.m04 = function (B, X, t0, t1) { const out = [];
    for (let i = 61; i < B.length - 2; i++) { const b = B[i], a = X.atr[i - 1]; if (!(a > 0) || B[i + 1].t < t0 || B[i + 1].t >= t1) continue;
      for (const d of [1, -1]) { if (!tbd(b, d) || b.h - b.l < 2 * a) continue; let ext = true; for (let j = i - 10; j < i; j++) if (d > 0 ? B[j].h >= b.c : B[j].l <= b.c) { ext = false; break; } if (!ext) continue;
        let ls = i - 60; for (let j = i - 60; j <= i; j++) if (d > 0 ? B[j].l < B[ls].l : B[j].h > B[ls].h) ls = j;
        let k = 0; for (let j = Math.max(ls, 11); j <= i; j++) { const y = B[j], ay = X.atr[j - 1]; if (!tbd(y, d) || !(ay > 0) || y.h - y.l < 2 * ay) continue; let e2 = true; for (let q = j - 10; q < j; q++) if (d > 0 ? B[q].h >= y.c : B[q].l <= y.c) { e2 = false; break; } if (e2) k++; }
        const r = ev1(B, i + 1, b.o, { k, len: i - ls, d }); if (r && (B[i + 1].c - b.o) * d > 0) out.push(r); } }
    return out; };

  // ---------- swing pivots shared by M07 ----------
  function pivots(B, X, onHigh) { const piv = []; for (let c = 4; c < B.length - 1; c++) { const i = c - 2; let isH = true, isL = true;
      for (let k = i - 2; k <= i + 2; k++) { if (k === i) continue; if (!(B[i].h > B[k].h)) isH = false; if (!(B[i].l < B[k].l)) isL = false; }
      if (isH === isL) continue; const s = isH ? 1 : -1, v = isH ? B[i].h : B[i].l; const last = piv[piv.length - 1];
      if (last && last.s === s) { if (s * (v - last.v) > 0) { last.v = v; last.i = i; } else continue; } else piv.push({ s, v, i }); onHigh(piv, c, s); } }
  // ---------- M07 ----------
  BA.m07 = function (B, X, t0, t1) { const out = []; let busy = -1;
    pivots(B, X, (piv, c, s) => { const h = piv.length - 1, a = X.atr[c]; if (!(a > 0) || h < 1 || s * (piv[h].v - piv[h - 1].v) < a) return;
      let n = 1, k = h; while (k - 3 >= 0) { const Hp = piv[k - 2], Lb = piv[k - 1], Lp = piv[k - 3]; if (s * (piv[k].v - Hp.v) > 0 && s * (Lb.v - Lp.v) > 0 && s * (Hp.v - Lp.v) >= a) { n++; k -= 2; } else break; }
      if (n < 3 || c <= busy) return; const L0 = piv[k - 1].v, Lb = piv[h - 1].v, top = piv[h].v;
      for (let j = c + 1; j < B.length - 1; j++) { const y = B[j]; if (s > 0 ? y.h > top : y.l < top) return; if (s > 0 ? y.c < Lb : y.c > Lb) {
          if (y.t < t0 || y.t >= t1 || (y.c - L0) * s <= 0) return; const r = ev1(B, j, L0, { s, n }); if (r) { r.w2 = r.hit === 1 && r.end - j <= 184 ? 1 : 0; out.push(r); busy = r.end; } return; } } });
    return out; };

  // ---------- M10 ----------
  BA.m10 = function (B, X, t0, t1) { const out = []; const busy = { trend: -1, none: -1 };
    for (let i = 35; i < B.length - 2; i++) { const b = B[i], a = X.atr[i - 1]; if (!(a > 0) || b.t < t0 || b.t >= t1) continue;
      let hi = -1e12, lo = 1e12; for (let j = i - 4; j < i; j++) { hi = Math.max(hi, B[j].h); lo = Math.min(lo, B[j].l); } if (hi - lo > 1.5 * a) continue;
      const d = b.c > hi ? 1 : b.c < lo ? -1 : 0; if (!d) continue;
      let h30 = -1e12, l30 = 1e12; for (let j = i - 30; j < i; j++) { h30 = Math.max(h30, B[j].h); l30 = Math.min(l30, B[j].l); }
      const side = d > 0 ? X.above[i] : X.below[i]; const g = side >= 10 && (d > 0 ? h30 - hi <= a : lo - l30 <= a) ? 'trend' : X.above[i] < 3 && X.below[i] < 3 ? 'none' : null;
      if (!g || i <= busy[g]) continue; const r = ev1(B, i, d > 0 ? lo : hi, { g, d }); if (r) { out.push(r); busy[g] = Math.min(r.end, i + 20); } }
    return out; };

  // ---------- M17 ----------
  BA.m17 = function (B, X, t0, t1) { const out = []; const days = new Map();
    for (let i = 0; i < B.length; i++) { const t = B[i].t; if (t < t0 || t >= t1) continue; const k = U.tdKey(t); const g = days.get(k) || { idx: [] }; g.idx.push(i); days.set(k, g); }
    for (const [day, g] of days) for (const w0 of [8, 13]) { const W = [], after = [];
      for (const i of g.idx) { const u = U.uk(B[i].t); const s = (u.h - w0) * 4 + u.mi / 15; if (s >= 0 && s < 8) W.push(i); else if (s >= 8 && W.length === 8) after.push(i); }
      if (W.length < 8 || !after.length) continue; const O = B[W[0]].o, Pc = B[W[7]].c, d = Math.sign(Pc - O), a = X.atr[W[7]]; if (!d || !(a > 0)) continue;
      let run = d > 0 ? -1e12 : 1e12, pb = 0; for (const i of W) { const b = B[i]; if (d > 0) { pb = Math.max(pb, run - b.l); run = Math.max(run, b.h); } else { pb = Math.max(pb, b.h - run); run = Math.min(run, b.l); } }
      const move = d * (run - O); if (move < 4 * a || pb > 0.3 * move) continue; const need = 1.5 * Math.max(pb, 0.5 * a); let Xx = run;
      for (const i of after) { const b = B[i]; const pull = d > 0 ? Xx - b.l : b.h - Xx; if (pull >= need) { const Q = b.c; if ((Xx - Q) * d <= 0) break; const S = Q - (Xx - Q);
          if (d > 0 ? b.l <= S : b.h >= S) break; const r = res(B, i + 1, Xx, S); if (r) out.push({ t: b.t, day, w0, d, hit: r.hit, p0: mp0(Q, Xx, S) }); break; }
        Xx = d > 0 ? Math.max(Xx, b.h) : Math.min(Xx, b.l); } }
    return out; };

  // ---------- M20 ----------
  BA.m20 = function (B, X, t0, t1) { const days = new Map(); for (let i = 0; i < B.length; i++) { const k = U.tdKey(B[i].t); const g = days.get(k) || { idx: [] }; g.idx.push(i); days.set(k, g); }
    const keys = [...days.keys()].sort((x, y) => x - y); const closes = []; const out = [];
    for (const k of keys) { const g = days.get(k).idx, n = g.length;
      if (closes.length >= 20 && n >= 20 && B[g[0]].t >= t0 && B[g[0]].t < t1) { const ema = closes.slice(-20).reduce((s, x, q, A) => (q ? x * (2 / 21) + s * (1 - 2 / 21) : x), 0);
        const pre = B[g[n - 5]].c, last = B[g[n - 1]].c, tr = Math.sign(pre - ema), a = X.atr[g[n - 5]];
        if (tr && a > 0) out.push({ t: B[g[n - 1]].t, day: k, tr, r: ((last - pre) * tr) / a, pts: (last - pre) * tr }); }
      closes.push(B[g[n - 1]].c); }
    return out; };

  // ---------- Z7 ----------
  BA.z7 = function (B, X, t0, t1) { const H = []; let cur = null;
    for (let i = 0; i < B.length; i++) { const hk = Math.floor(B[i].t / 3600); if (!cur || cur.k !== hk) { cur = { k: hk, o: B[i].o, h: B[i].h, l: B[i].l, c: B[i].c, last: i }; H.push(cur); } else { cur.h = Math.max(cur.h, B[i].h); cur.l = Math.min(cur.l, B[i].l); cur.c = B[i].c; cur.last = i; } }
    const act = []; const out = []; let hp = 4;
    for (let i = 0; i < B.length - 1; i++) {
      while (hp < H.length && H[hp].last < i) { const p = hp - 2; let isH = true, isL = true; for (let q = p - 2; q <= p + 2; q++) { if (q === p) continue; if (!(H[p].h > H[q].h)) isH = false; if (!(H[p].l < H[q].l)) isL = false; }
        if (isH) act.push({ s: 1, L: H[p].h }); if (isL) act.push({ s: -1, L: H[p].l }); hp++; }
      const b = B[i]; for (let q = act.length - 1; q >= 0; q--) { const lv = act[q]; if ((b.c - lv.L) * lv.s <= 0) continue; act.splice(q, 1);
        if (b.t < t0 || b.t >= t1) continue; const s = lv.s, L = lv.L, a = X.atr[i]; if (!(a > 0)) continue; let Xx = s > 0 ? b.h : b.l;
        for (let j = i + 1; j < Math.min(B.length - 1, i + 41); j++) { const y = B[j]; const back = s > 0 ? y.l <= L : y.h >= L;
          if (back) { if (s * (Xx - L) < a) break; const S = L - (Xx - L), Q = y.c; if (s > 0 ? y.l <= S || Q <= S || Q >= Xx : y.h >= S || Q >= S || Q <= Xx) break;
            const r = res(B, j + 1, Xx, S); if (r) out.push({ t: y.t, day: U.tdKey(y.t), s, hit: r.hit, p0: mp0(Q, Xx, S) }); break; }
          Xx = s > 0 ? Math.max(Xx, y.h) : Math.min(Xx, y.l); } }
      if (act.length > 400) act.splice(0, act.length - 400); }
    return out; };

  const ex = (a) => (a.length ? a.reduce((s, x) => s + x.hit - x.p0, 0) / a.length : NaN);
  const mr = (a) => (a.length ? a.reduce((s, x) => s + x.r, 0) / a.length : NaN);
  BA.ex = ex; BA.mr = mr;
  BA.stats = {
    M04a: (E) => ex(E.filter((x) => x.k >= 3)) - ex(E.filter((x) => x.k === 1)),
    M04b: (E) => ex(E.filter((x) => x.len >= 30)) - ex(E.filter((x) => x.len < 10)),
    M07: (E) => ex(E), M10a: (E) => ex(E.filter((x) => x.g === 'trend')),
    M10b: (E) => ex(E.filter((x) => x.g === 'trend')) - ex(E.filter((x) => x.g === 'none')),
    M17: (E) => ex(E), M20: (E) => mr(E), Z7: (E) => ex(E) };
  BA.src = { M04a: 'c', M04b: 'c', M07: 'ch', M10a: 'f', M10b: 'f', M17: 'sp', M20: 'lh', Z7: 'z' };
  BA.all = function (B, t0, t1) { const X = window.__B3.prep(B); return { c: BA.m04(B, X, t0, t1), ch: BA.m07(B, X, t0, t1), f: BA.m10(B, X, t0, t1), sp: BA.m17(B, X, t0, t1), lh: BA.m20(B, X, t0, t1), z: BA.z7(B, X, t0, t1) }; };
  BA.merge = function (L) { const o = {}; for (const k of ['c', 'ch', 'f', 'sp', 'lh', 'z']) o[k] = [].concat(...L.map((x) => x[k])); return o; };
  BA.summ = function (ev, reps) { const o = {}; for (const k in BA.stats) o[k] = B9.bs(ev[BA.src[k]], BA.stats[k], reps); return o; };
})();
