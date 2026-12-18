# Batch 8 protocol: climaxes, channel start, final flags, small pullbacks, last-hour drift, breakout pullbacks

**Status: pre-registered, 18 Dec 2026 11:30 UK. Frozen on commit.** No results have been computed on real data.

**Why:** the user asked on 18 Dec to continue with the book. These are the remaining Tier B items plus two Tier C items with a mechanical definition (`SYNTHESIS.md`: M04, M07, M10, M17, M20, Z7).
- **M22** (a very small late range expands) is not tested: under any random walk an unusually small range almost always expands, so the claim can't be told apart from noise (SYNTHESIS already says this).
- **Z10** is not tested: too rare.

**Instrument:** OANDA:XAUUSD, 15m. Common rules (ATR14, EMA20, trend bar, martingale null p0, no-horizon resolution, mirror pooling, day-block bootstrap with 10,000 resamples) are the same as Batch 7 (`batch7_moves_protocol.md`). Holm over the **8 primary tests** at family α = 0.10.

In every test below, **T** is the target the book predicts price reaches first and **S** is the opposite exit. Unless stated, S = P + (P − T) (equal distance), so p0 ≈ 0.5. Excess = hit − p0.

## M04: climax sequence (ch 6, 10, 18, 21)
- **Climax bar:** a trend bar in direction d with range ≥ 2 × ATR (ATR at the previous bar) that closes beyond the prior 10 bars' extreme.
- **Leg:** for d = up, the leg starts at the lowest low of the previous 60 bars. **k** = the number of up-climax bars from the leg start to this one, inclusive. **Leg length** = bars since the leg start.
- **Event:** the bar after the climax bar. P = its close. T = the climax bar's open (the correction "tests the pause"). Skip if that bar already reached T.
- **M04a (primary):** excess(k ≥ 3) − excess(k = 1). **Book:** > 0 (the third consecutive climax leads to a bigger reversal).
- **M04b (primary):** excess(leg length ≥ 30) − excess(leg length < 10). **Book:** > 0 (exhaustion after 30+ bars).

## M07: return to the channel's start (ch 1, 15, 21)
- **Channel:** a push-3-or-more chain of swing highs (the Batch 7 B8 definition: 2-bar pivots, rising highs and lows, each push ≥ 1 ATR). Channel start L0 = the low before its first push. Lb = the last higher low.
- **Event:** after the chain's last confirmed high, the first 15m close beyond Lb (the channel breaks), provided no new chain high came first. P = that close. **T = L0**, S = P + (P − L0).
- **M07 (primary).** **Book:** excess > 0. Descriptive: the share that reach L0 within 2 trading days (≈ 184 bars).

## M10: final flag (ch 5, 6, 7, 15)
- **Tight range:** the 4 bars before the breakout bar, with total high − low ≤ 1.5 × ATR.
- **Breakout:** the next bar closes beyond the range in direction d. P = its close. **T = the far side of the range** (the breakout fails back through the flag).
- **Trend group:** at the breakout bar, ≥ 10 consecutive closes on the d side of the EMA, and the range high (for d = up) is within 1 ATR of the 30-bar high.
- **No-trend group:** fewer than 3 consecutive closes on either side of the EMA.
- **M10a (primary):** excess(trend group). **Book:** > 0.
- **M10b (primary):** excess(trend) − excess(no-trend). **Book:** > 0.

## M17: small-pullback sessions (ch 18, 23; T119)
- **Windows:** London (08:00–09:45 UK bars, cut 10:00) and New York (13:00–14:45 UK bars, cut 15:00), pooled.
- d = sign(close at the cut − open of the window). Move = window extreme in d − window open. Pbmax = the largest pullback inside the window (as in M12).
- **Small-pullback session:** move ≥ 4 × ATR and pbmax ≤ 0.3 × move.
- **Event:** after the cut, the same trading day, the first bar whose pullback from the running extreme X reaches 1.5 × max(pbmax, 0.5 ATR). Q = its close. **T = X** (a new extreme, i.e. the trend resumes); S = Q − (X − Q) on the other side. Skip if Q is already beyond either.
- **M17 (primary).** **Book:** excess > 0.

## M20: last-hour drift with the daily trend (ch 18; ZZZ)
- **Daily trend:** the sign of (the last close before the final hour − the EMA20 of the previous 20 daily closes), where a daily close = the last 15m close of the trading day.
- **Final hour:** the last 4 bars of the trading day. r = (last close − close before the final hour) × trend / ATR.
- **M20 (primary):** mean r. **Book:** > 0. Also shown in points against the 0.6-point round-trip cost.

## Z7: breakout pullback at broken 1H swing levels (ch 17, 18)
- **Levels:** 1H swing highs and lows (1H bars built from the 15m bars; 2-bar pivots, confirmed 2 hours later).
- **Break:** the first 15m close beyond an active level L.
- **Pullback:** within the next 40 bars, the first bar that trades back to L, provided price first went ≥ 1 ATR beyond L (running extreme X). Q = its close. **T = X** (resume), **S = L − (X − L)** (mirror). Skip if the touch bar reaches S or Q is beyond either.
- **Z7 (primary).** **Book:** excess > 0 (broken resistance acts as support).
- **Overlap:** for Z7, one event per level.

## Splits (same as Batch 7)
| Split | Data |
|---|---|
| **Discovery** | live 15m, 3 Feb – 16 Dec 2026 |
| **Validation** | 2024 and 2025 |
| **Holdout** | 2019, 2021, 2022 and 2023, pooled |

**Supported** = same sign in discovery and validation, Holm-significant in validation, and the same sign in the holdout. Validation verdicts are committed before the holdout. As in Batch 7, a holdout effect within ±0.02 (M20: ±0.01 ATR) is read as no evidence.

## Random-walk check
The same synthetic bars as Batch 7 (real times and ranges, random paths). Any bias is fixed by amendment before real data.

## Amendments
- **A1 (18 Dec 2026, 11:50 UK, before real data). Look-ahead bug in M17, fixed.**
  - The random-walk check gave M17 an excess of **+0.26** on pure noise.
  - **Cause:** the trading day starts at 23:00 UK, so the evening bars at the start of the day were treated as "after the cut". The test was finding pullbacks *before* the window and scoring them on a move it had already seen.
  - **Fix:** only bars after the 8 window bars count. M17 is now −0.000 (200 local runs).
  - **The other tests** average within ±0.006 over 200 local runs, and within ±0.013 over 32 browser runs with real bar times and ranges. M07 and Z7 lean about +0.005 (z about 2.5 locally), well inside the ±0.02 no-evidence band. Nothing else changed.
  - **Batch 7 checked for the same bug:** M12 only uses the 8 window bars and the session's last close, and its reference sessions (London 08–12 for NY; Asia 00–07 for London) never include the 23:00 bars. Not affected.
