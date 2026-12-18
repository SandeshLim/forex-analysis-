# Batch 3 protocol: the book's core trend claims (M01, M02, M03, M05)

**Status: pre-registered, 18 Dec 2026 08:40 UK. Frozen on commit.** No results have been computed. Amendments go at the bottom before any affected result is seen.

**Instrument:** OANDA:XAUUSD. Research only.

**Book basis:**
- **M01:** Part III intro and ch 15: "about 80% of reversal attempts fail", "about 80% of range breakouts fail".
- **M02:** Part III intro and ch 21–22: about 60% odds of an equal-distance move in spike phases, about 50% in ranges.
- **M03:** ch 20 and 21: corrections have two legs; "the market tries twice".
- **M05:** ch 10: after about 4 consecutive trend bars, the first counter-trend entry fails and the second is better.

**Method (as Batch 2):**
- **Compare against the martingale null:** p0 = |P − S| / (|P − T| + |P − S|).
- **Excess** = hit rate − p0.
- **Resolution:** no time horizon; a same-bar tie counts as 0.5; the data end is unresolved.
- **Before real data is used, the code is checked on synthetic random walks**, and any bias is fixed by amendment.

## Common definitions (bar-count based, so they apply to any timeframe)
| Term | Definition |
|---|---|
| **ATR** | 14-bar mean true range, at the event bar |
| **EMA** | 20-bar EMA of closes |
| **Trend bar** | \|close − open\| ≥ 0.5 × (high − low). Bull if close > open |
| **Bull trend state** at bar i | the last 20 closes (i−19 … i) are all above the EMA. Bear is the mirror |

## M01a: reversal attempts in a strong trend fail
- **Event:** in a bull trend state, the first bar that is a **bear trend bar closing below the prior bar's low** (a reversal attempt). One event per uninterrupted trend state. Mirror for bear.
- **From** P = its close:
  - T = the highest high of the last 20 bars (the trend resumes to a new high);
  - S = P − 1 × ATR (the reversal gets going).
- **Book prediction:** a hit rate around 80%, i.e. **excess > 0**. A positive excess means trend inertia.

## M01b: breakouts from tight ranges fail
- **Range:** the 20 bars ending at bar i−1 have a total high − low ≤ 3 × ATR(i−1).
- **Breakout:** bar i closes above the range high (or below the low). One event per range: the range must not overlap an earlier event's range.
- **From** P = the breakout close:
  - **failure** T = the range midpoint;
  - **continuation** S = range high + 1 × range height (a measured move).
- **Book prediction:** failure more often than chance, i.e. **excess > 0**.

## M02: equal-distance odds by phase
- At each bar close, classify the phase (with-trend direction d):
  - **Spike:** the last 3 bars are all trend bars in direction d, and each closes beyond the previous close by ≥ 0.3 × ATR.
  - **Range:** the 20-bar high − low ≤ 3 × ATR, and the bar isn't a spike.
  - Other bars are not used.
- **Sampling:** every bar that qualifies, but at most one per 5 bars per phase. That cuts the dependence; the day-block bootstrap handles the rest.
- **Outcome:**
  - Spike: P(+1 ATR in direction d before −1 ATR), with p0 = 0.5.
  - Range: direction d = the sign of the last bar's body.
- **Primary:** (i) the spike excess vs 0.5; (ii) the spike hit rate − the range hit rate.
- **Book prediction:** spike about 0.60, range about 0.50.

## M03: two-leg corrections
- **Event:** in a bull trend state, the **first close below the EMA** starts a correction.
  - **Leg-1 low** = the lowest low from that bar until the first bar that closes above the prior bar's high (the bounce bar).
  - The bounce bar must arrive within 20 bars; otherwise the event is dropped.
  - The trend high = the highest high of the 20 bars before the correction started.
- **From** P = the bounce bar's close:
  - T = leg-1 low − 0.1 × ATR (a second leg makes a lower low);
  - S = the trend high (the trend resumes to a new high first).
- **Book prediction:** excess > 0 (a second leg is more likely than chance).

## M05: first vs second counter-trend entry after a run
- **Run:** ≥ 4 consecutive bull trend bars. The run high = their highest high.
- **First entry:** the first later bar that closes below the prior bar's low (a short at the close).
- **Second entry:** after the first entry, if price trades above the run high (the first entry failed), the next bar that closes below the prior bar's low, within 10 bars of the first entry.
- **Outcome for each entry:** T = entry − 1 × ATR, S = entry + 1 × ATR, p0 = 0.5. Mirror for bear runs.
- **Primary:** (i) the first-entry excess vs 0.5 (book: < 0); (ii) the second-entry hit rate − the first-entry hit rate (book: > 0).

## Data and splits
- **Primary timeframe: 4H** (live chart, from 2014).
  - Discovery 2014–2018; validation 2019–2022; **holdout 2023 – 16 Dec 2026**.
  - The holdout is opened only after the validation verdicts are committed.
- **Secondary: 1H** (Jan 2023 – Dec 2026). **Exploratory only**, reported with the same discovery / validation dates as Batch 2.
- **Prior use:** 4H data was used before for the 50% / Fibonacci study, but not for these events.

## Statistics and decisions
- **Primary family** (Holm, family α = 0.10, on validation):
  1. M01a excess;
  2. M01b excess;
  3. M02 spike excess;
  4. M02 spike − range;
  5. M03 excess;
  6. M05 first-entry excess;
  7. M05 second − first.
- **Bootstrap:** the day-block bootstrap with 10,000 resamples; "day" = the trading day of the event.
- **"Supported"** = same sign in discovery and validation, Holm-significant in validation, and same sign in the holdout.
- **Also reported** next to the book's numbers: the raw hit rates (e.g. "80% of reversal attempts fail" vs what was observed), and the p0 each one should be compared with.

## Amendments
(none)

**Random-walk check (before real data, 18 Dec 08:50):** five synthetic seeds of 20,000 bars each. Every primary statistic scattered around 0 with no consistent sign (for example, the M01a excesses were +0.009, +0.015, −0.007, +0.023 and +0.027, all p > 0.3). No bias fix was needed.
