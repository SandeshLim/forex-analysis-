// Polaris Atlas — level-event tests (discovery 2022-23). Runs in the TradingView page on window.__PX.B
// (annotated 1m bars: t,o,h,l,c,k=trading day,seg=A|pL|L|pN|N|post|eve) and window.__PX.rows (complete days).
// Families: AS = ASH/ASL tested 02:00-07:00 NY; LD = LDH/LDL tested 07:00-12:00 NY;
//           PD = previous-day H/L, PW = previous-week H/L, tested Asia start-12:00 NY, only if not yet crossed.
// Events at the first cross: sw1/br1 (1m candle closes back inside / beyond), sw5/br5, sw15/br15 (the 5m/15m candle
// containing the cross), fail15 (first close beyond, then a close back inside within 15 min), acc15/acc60 (no close back
// inside for 15/60 min), rt (first retest of the level after acc15).
// Outcome from the reference candle close: which comes first within 60 min, 0.1 ADR toward the reversal side (rev=1)
// or 0.1 ADR toward continuation (rev=0); plus signed moves at 5/15/30/60 min in ADR units (+ = reversal).
// Control: the same detection on dummy levels L + side*delta*ADR, delta = ±U(0.05,0.25), 200 draws, same validity rules.
const B = window.__PX.B;
function fp(r, side, adr) {
  const c0 = side * B[r].c, d = 0.1 * adr; let res = null;
  for (let j = r + 1; j <= r + 60 && j < B.length; j++) {
    const hi = side > 0 ? B[j].h : -B[j].l, lo = side > 0 ? B[j].l : -B[j].h;
    const up = hi >= c0 + d, dn = lo <= c0 - d;
    if (dn && !up) { res = 1; break } if (up && !dn) { res = 0; break } if (up && dn) { res = null; break }
  }
  const mv = h => { const j = Math.min(r + h, B.length - 1); return (c0 - side * B[j].c) / adr };
  return { rev: res, m5: mv(5), m15: mv(15), m30: mv(30), m60: mv(60) };
}
function ev(i0, i1, L, side, adr) {
  const HH = j => side > 0 ? B[j].h : -B[j].l, LL = j => side > 0 ? B[j].l : -B[j].h, CC = j => side * B[j].c, Lx = side * L;
  if (side * B[i0].o >= Lx) return null;
  let i = -1; for (let j = i0; j <= i1; j++) { if (HH(j) > Lx) { i = j; break } }
  if (i < 0) return { none: 1 };
  const out = {};
  if (CC(i) <= Lx) out.sw1 = fp(i, side, adr); else out.br1 = fp(i, side, adr);
  for (const [nm, s] of [['5', 300], ['15', 900]]) {
    const end = (Math.floor(B[i].t / s) + 1) * s; let r = i;
    while (r + 1 < B.length && B[r + 1].t < end) r++;
    out[(CC(r) <= Lx ? 'sw' : 'br') + nm] = fp(r, side, adr);
  }
  let j = i; while (j <= i1 && CC(j) <= Lx) j++;
  if (j <= i1) {
    let back = -1; for (let q = j + 1; q <= j + 60 && q < B.length; q++) { if (CC(q) <= Lx) { back = q; break } }
    if (back >= 0 && back <= j + 15) out.fail15 = fp(back, side, adr);
    if (back < 0 || back > j + 15) {
      out.acc15 = fp(j + 15, side, adr);
      for (let q = j + 16; q <= i1; q++) { if (LL(q) <= Lx) { out.rt = fp(q, side, adr); break } }
    }
    if (back < 0) out.acc60 = fp(j + 60, side, adr);
  }
  return out;
}
// Validity: a level (real or dummy) is used only if the window opens on the near side and nothing between `pre`
// (Asia start for AS, London start for LD, trading-day start for PD, week start for PW) and the window start crossed it.
// p-values: two-sided normal test of the real reversal-first rate against the mean dummy rate; Benjamini–Hochberg over 40 tests.
