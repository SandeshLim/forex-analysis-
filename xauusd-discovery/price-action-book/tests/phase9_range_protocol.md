# Phase 9 protocol: can the size of the NY session be forecast at 13:00?

**Status: pre-registered, 19 Dec 2026 08:20 UK. Frozen on commit.** No range data has been loaded for this question.

**Why:** eight batches found no way to forecast gold's *direction*. Volatility clusters in almost every market, so a session's *size* may be forecastable. If it is, it helps the user decide whether to trade the NY session at all, and how realistic a 2R target is. The user approved this direction on 19 Dec.

**Instrument:** OANDA:XAUUSD, 1H bars, UK time.
- The **trading day** ends at 17:00 New York.
- **Sessions are the user's:** Asia = the bars starting 00:00–06:00, London = 08:00–11:00, NY = 13:00–16:00.

## What is forecast
- **y = ln(NY range / ADR14).**
  - NY range = highest high − lowest low of the four NY bars (13:00–16:59).
  - ADR14 = the mean high–low range of the previous 14 completed trading days.
- Days with any of the four NY bars missing are skipped.

## Information allowed (all known by 12:59 UK)
| Code | Predictor |
|---|---|
| x1 | ln(Asia range / ADR14) |
| x2 | ln(London range / ADR14) |
| x3 | ln(yesterday's full range / ADR14) |
| x4 | ln(yesterday's NY range / ADR14) |
| x5 | Distance from the 12:59 price to the nearer of last week's high and low, in ADR14, capped at 2 |
| x6–x9 | Day of week (Tuesday–Friday dummies; Monday is the base) |

## Models (no others will be reported as results)
| Model | How it is built |
|---|---|
| **B1, the benchmark** | The mean of y over the previous 20 trading days ("NY is usually about this share of ADR lately") |
| **F1, the forecast** | Ordinary least squares of y on x1–x9 plus a constant, **fitted once on discovery data and then frozen** |

## Splits
| Split | Data | Role |
|---|---|---|
| **Discovery** | Live 1H, 3 Feb – 18 Dec 2026 | F1 is fitted here (in-sample, so its score here is optimistic) |
| **Validation** | Live 1H, 2024–2025 | F1 applied with frozen coefficients |
| **Holdout** | Live 1H, 2023 (and 2019–2022 from Bar Replay 1H loads, if needed) | Opened once, after the validation verdicts are committed |

## Primary tests (Holm over 2, α = 0.10)
- **P1, ranking:** Spearman correlation between F1's forecast and the actual y is > 0.
- **P2, beats the benchmark:** mean squared error of F1 < that of B1. The statistic is the mean per-day difference in squared error, with a day-block bootstrap of 10,000 resamples.
- **Supported** = both pass in validation, and both have the same sign in the holdout.

## Secondary (descriptive, no claims)
- Actual NY range / ADR in F1's lowest, middle and highest forecast thirds (thirds cut within each split). Also the share of days where NY moved at least 0.3 × ADR, the distance a 2R target needs with the Phase 8 stop.
- Each predictor's coefficient, with its sign.
- The same test with London as the target (cut at 08:00, predictors x1, x3, x5 and day of week), exploratory only.

## Only if P1 and P2 are supported: the use test (committed separately, before running)
Rerun the Phase 8 zone signals (C2: fixed 0.15-ADR stop, NY only) with F1's forecast attached. Report R in the lowest-forecast third against the other two. Pre-stated expectation: low-forecast days do worse (the 2R target is less often reachable).

## Random-walk check (before real data)
On synthetic hourly bars with the same times and **shuffled** daily volatility (so that there's no real clustering), F1 fitted on one synthetic year should show Spearman ≈ 0 and no MSE gain over B1 in another. If it doesn't, the method has a leak, which is fixed by amendment.

## Chart handling
Loading 1H history means switching the chart to 1H and asking for older bars. Before: record the resolution, autoscale and replay state. Afterwards: restore them. No drawings, scripts or settings are changed.

## Amendments
- **A1 (19 Dec 2026, 08:40 UK, before any real result). Shared-denominator bias found on random walks and fixed.**
  - **Problem:** with every quantity divided by ADR14, the forecast beat the benchmark on pure noise in 6 of 6 runs (Spearman +0.07, mean squared error −0.005). ADR's own random wobble moved every ratio together, so F1 was partly forecasting ADR noise.
  - **Fix, in the same spirit:**
    - **Target:** y = ln(NY range in points).
    - **Predictors:** ln Asia range, ln London range, ln yesterday's range, ln yesterday's NY range, **ln ADR14**, distance to last week's high/low in ADR (capped at 2), and day-of-week dummies.
    - **B1:** the mean of y over the previous 20 trading days.
    - **P1:** Spearman(F1, y) **minus** Spearman(B1, y), i.e. does F1 rank days better than the benchmark does. Bootstrap over days.
    - **P2:** unchanged (mean squared error difference).
    - **Descriptive thirds:** still report actual NY range / ADR.
  - **Re-check on 8 noise runs:** P1 +0.009 (run-to-run sd 0.041), P2 −0.0012. Both are about zero.
