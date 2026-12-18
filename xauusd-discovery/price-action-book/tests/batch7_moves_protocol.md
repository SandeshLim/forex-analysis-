# Batch 7 protocol: measured moves, three pushes, strength checklist (M08, B8, M12)

**Status: pre-registered, 18 Dec 2026 11:20 UK. Frozen on commit.** No results have been computed on real data.

**Why:** the user asked on 18 Dec to keep going with the book. These are the three Tier B items with the clearest mechanical definitions left (`SYNTHESIS.md`: M08, B8, M12).

**Instrument:** OANDA:XAUUSD. **Primary timeframe:** 15m. 1H (built from the same 15m bars) is exploratory only.

## Common rules
| Term | Definition |
|---|---|
| **ATR** | 14-bar ATR (the `__B3.prep` function, as in Batches 3–6) |
| **EMA** | EMA20 |
| **Trend bar** | \|close − open\| ≥ 0.5 × range, coloured in direction d |
| **Martingale null** | From reference price P with target T and stop S: p0 = \|P − S\| / (\|P − T\| + \|P − S\|). Excess = hit − p0 |
| **Resolution** | Later bars only, with no time horizon. A bar touching both T and S counts 0.5. A bar is never used both to define an event and to resolve it |
| **Overlap** | A new event of the same test can't start until the previous one has resolved or 20 bars have passed |
| **Mirror** | Every test includes its mirror image, pooled |
| **Statistics** | Day-block bootstrap, 10,000 resamples, two-sided p; Holm over the 7 primary tests at family α = 0.10 |

## M08: measured move from a spike (ch 6 pp. 135–142; ch 15; ch 21–22)
- **Spike:** a maximal run of ≥ 3 consecutive bars, each a trend bar in direction d and each closing beyond the prior close in d. Height H = \|last close − first open\|. Require H ≥ 3 × ATR (ATR at the bar before the run).
- **Event bar:** the first bar after the run (the bar that ends it). P = its close. If that bar already reached T or S, skip.
- **Measured-move target:** T = last spike close + d × H. **Stop:** S = first spike open (the spike fails back to its start).
- **M08a (primary).** Hit = T before S. **Book:** excess > 0 (spikes usually reach a measured move).
- **M08b (primary): is the target a turning point?**
  - For each level L = last spike close + d × f × H with f ∈ {0.75, 1.00, 1.25}, take the first bar that touches L before S is hit. Q = that bar's close.
  - Reversal = price reaches L − d × 0.5H before L + d × 0.5H, from the next bar on; p0 from Q. Skip if Q is already beyond either bracket.
  - Primary statistic: reversal excess at f = 1.00 minus the mean reversal excess at f = 0.75 and 1.25 (placebo levels at nearby distances).
  - **Book:** > 0 (measured moves are magnets where trends pause or reverse).

## B8: three pushes / shrinking stairs (ch 15, 21, 24, 26; KKK, T127)
- **Swings:** 15m pivots with 2 bars each side (strict), confirmed 2 bars after the pivot. Pivots alternate high/low; two highs in a row keep the higher (lows likewise).
- **Push count** at a newly confirmed swing high Hn: the number of consecutive higher highs with higher lows ending at Hn (H1 < H2 < … with the lows between them rising). Each push (high minus the preceding low) must be ≥ 1 × ATR. Mirror for lows.
- **Event:** at the confirmation bar c of a push-2 or push-3 high (4+ recorded separately). P = close of c. T = the most recent higher low (the low between the last two highs; reaching it is a counter-trend break of structure). S = P + (P − T), so p0 = 0.5 by construction (reported from the martingale formula anyway). Skip if P is already beyond T.
- **B8a (primary).** Excess at push 3. **Book:** > 0 (channels and wedges tend to end on the third push).
- **B8b (primary).** Excess(push 3) − excess(push 2). **Book:** > 0.
- **B8c (primary).** Among push-3 events, excess(shrinking stairs: last push smaller than the previous one, measured as Hn − Hn−1 < Hn−1 − Hn−2) − excess(not shrinking). **Book:** > 0.
- Not tested: "the correction lasts about ⅓ of the pattern's bars" (no defensible null).

## M12: the strength checklist (ch 19; intro pp. 26–33; T108)
- **Window:** the first 2 hours of the New York session, 15m bars starting 13:00–14:45 UK (8 bars). Days missing any of these bars are skipped.
- **Direction d** = sign(close of the 14:45 bar − open of the 13:00 bar). P = close of the 14:45 bar. Days with d = 0 are skipped.
- **Outcome:** hit = 1 if the last 15m close of the same trading day (17:00 New York) is beyond P in direction d, 0 if not, 0.5 if equal. p0 = 0.5.
- **Score (0–9), features chosen now from the ch 19 list, written for d = up:**
  1. ≥ 4 of the 8 bars are bull trend bars.
  2. ≤ 1 bear trend bar.
  3. The largest pullback inside the window (running high minus a later low) ≤ ⅓ of the window's range.
  4. Mean close position (close − low)/(high − low) ≥ 0.6.
  5. A run of ≥ 3 consecutive higher closes.
  6. All 8 closes above the EMA20.
  7. The window's high was made in one of the last 2 bars.
  8. P is above the London high (bars 08:00–11:45 UK the same day).
  9. Mean overlap of consecutive bars (overlap / smaller range) ≤ 0.5.
- **M12a (primary).** Hit rate (score ≥ 6) − hit rate (score ≤ 3). **Book:** > 0.
- **M12b (primary): "better than plain momentum".** [hit(score ≥ 6) − hit(score ≤ 3)] − [hit(top third of m) − hit(bottom third of m)], where m = \|P − open\| / ATR and the thirds are cut within each data split. **Book:** > 0.
- **Descriptive:** overall continuation rate (plain momentum) and the up-d / down-d split, because gold's 2024–26 drift can flatter up days.
- **Exploratory:** the same with London (window 08:00–09:45, feature 8 uses the Asia high, 00:00–06:45).

## Data and splits
| Split | Data |
|---|---|
| **Discovery** | 15m live, 3 Feb – 16 Dec 2026 |
| **Validation** | 15m replay loads for 2024 and 2025 (already in memory) |
| **Holdout** | 15m replay loads for 2019, 2021, 2022 and 2023, pooled (also shown by year). None of these years has been used for any Batch 7 hypothesis. (2022–23 were used for Batch 6's bar patterns and 2019/2021 for earlier batches, which is different questions on the same prices.) |

**Supported** = same sign in discovery and validation, Holm-significant in validation, and the same sign in the pooled holdout. Validation verdicts are committed before the holdout is run.

## Random-walk check (before real data)
The same code runs on synthetic bars that keep each real bar's time and range but take random direction (15 Gaussian sub-steps, scaled to the real bar's range). Every excess and difference should be about 0. Any bias found is fixed by an amendment here, before real data.

## What this batch cannot show
These are probability tests, not trading results; costs are not applied. Tick volume is not used. A pass would mean the pattern carries some information, not that it is tradeable.

## Amendments
- **A1 (18 Dec 2026, 11:40 UK, before real data). Random-walk check: no change to the tests.**
  - Locally: 150 synthetic years with session-shaped volatility. In the browser: 60 runs that keep the real 2022, 2024, 2025 and 2026 bar times and ranges.
  - Every statistic averaged within ±0.012 of zero. B8a and B8b lean about −0.007 (z about −2 in the browser runs, −0.6 in the 150-seed local run). M12a leans about +0.01 (z 1–2).
  - These are far smaller than one split's sampling error (about ±0.03–0.10), so nothing is corrected. A real result within ±0.02 of zero will be read as no evidence either way.
