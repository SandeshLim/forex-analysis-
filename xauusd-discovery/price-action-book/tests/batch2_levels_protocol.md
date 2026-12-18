# Batch 2 protocol: levels and ranges (M09, Z6, Z8, M21)

**Status: pre-registered, 18 Dec 2026 08:00 UK. Frozen on commit.** No results have been computed. Changes go in the Amendments log before the affected results are looked at.

**Source:** `SYNTHESIS.md`, Tier A.
**Book basis:**
- ch 15 and 22: a failed breakout re-enters the range and tests the other side;
- ch 13 and 21: many tests of a level lead to a break;
- Part III intro and ch 23: the first pullback after a trend change is the best;
- ch 13 fig 13.6: a move of about one ADR from the open attracts a bounce.

**Instrument:** OANDA:XAUUSD. All times are UK. Research only; no trades.

**Lessons carried over from Batch 1:**
1. **Costs:** 0.6 points (London/NY) and 0.8 points (Asia) per round trip. The user accepted these defaults on 18 Dec.
2. **Minimum stop:** every trade version uses a stop of **at least 0.10 × ADR**, so costs can't swamp tiny stops.
3. **Probability first:** the primary outcome of each question is a *probability compared with a martingale null*. Trade expectancy is secondary.

## 1. The martingale null (used for M09, Z8, M21)
- From a reference price P, if a "target" T and a "failure" level S lie on opposite sides, a driftless random walk hits T first with probability **p0 = |P − S| / (|P − T| + |P − S|)**.
- For each event, we record *hit* (1 if T is reached first, 0 if S is reached first) and p0.
- **Excess = mean(hit) − mean(p0)**, over events resolved within the horizon. Unresolved events are counted and reported, and left out of the excess.
- **Resolution uses 1H highs and lows.** If T and S are both inside one bar, it counts as a failure (conservative).

## 2. Definitions
**Common to all questions:**
- **ADR** = mean high–low of the last 14 completed trading days (a trading day ends at 17:00 New York time), fixed at the event.
- **Trading day open** = the first 1H bar of the trading day (23:00 UK in winter, 22:00 in summer).
- **Pivots:** a 1H pivot has 3 bars on each side and counts only once confirmed. A 4H pivot is the same.
- **Session of an event** = the UK session it occurs in. Events between sessions (12:00–13:00, 17:00–24:00, 07:00–08:00) are labelled "off".

### M09: failed range breakout → midpoint and opposite boundary
- **Ranges:**
  - **(a)** the previous trading day's high and low (PDH/PDL);
  - **(b)** the Asia range (00:00–07:00 UK) of the same day, with events only between 08:00 and 17:00;
  - **(c)** the previous week's high and low (PWH/PWL), using daily bars.
- **Event (a, b):**
  1. The first 1H bar of the period that trades beyond a boundary is the break.
  2. Within the next 4 bars of 1H (including the break bar), a 1H **close back inside** the range is the reclaim.
  3. The break extreme = the furthest price from the break bar to the reclaim bar.
  4. Only the first event per range per day. If both sides break before any reclaim, the event is dropped.
- **Event (c):** the first daily bar of the week that trades beyond PWH or PWL, then a daily close back inside within 2 daily bars.
- **Outcomes:** from P = the reclaim close, with S = the break extreme:
  - **(i)** target T = the range midpoint;
  - **(ii)** T = the opposite boundary.
- **Horizon:** 24 hours for (a, b); 5 trading days for (c).
- **Trade version** (secondary):
  - Entry at the reclaim close.
  - Stop = the break extreme + 0.02 ADR, widened to at least 0.10 ADR.
  - Target = the midpoint; also a 2R variant.
  - Exit at the horizon.

### Z6: clustered (equal) levels → break
- **Cluster level:**
  - Two or more confirmed 1H swing highs (or lows) within **0.03 ADR** of each other, all formed in the last **26 hours** before the cluster completes. No 1H close beyond the cluster's extreme since the first of them.
  - **Level** = the cluster's extreme. **Touch count** = the number of swings in the cluster.
- **Single level (comparison):** a confirmed 1H swing high (low) of the same age window with no other swing within 0.03 ADR. Same "not closed beyond" rule.
- **Event:** the first time, after the level is confirmed, that a 1H bar trades within 0.03 ADR of the level, or beyond it. Each level is used once.
- **Outcomes, within 24h:**
  - **Break** = a 1H close beyond the level by ≥ 0.05 ADR.
  - **Rejection** = a move of 0.30 ADR away from the level (back to the starting side) before a break.
  - **Neither** = otherwise.
- **Primary:** P(break | cluster) − P(break | single).
- **Secondary:** a dose-response by touch count (1, 2, 3+), and the same split by session.

### Z8: first vs later retest after a 4H BOS
- **BOS:** a 4H close beyond the most recent confirmed 4H swing high (up) or swing low (down). The broken swing price is the **level**.
- **Retest:** after the BOS bar, a 1H bar whose low (for an up BOS) comes within 0.03 ADR of the level, or below it.
  - After each retest, another retest is counted only after price has moved ≥ 0.15 ADR away from the level.
  - The sequence ends at an opposite 4H BOS, or 10 trading days after the BOS.
  - Retest number k = 1, 2, 3+.
- **Outcome** from P = the retest bar's close (up-BOS case; mirror for down):
  - T = level + 0.30 ADR;
  - S = level − 0.10 ADR;
  - horizon 48h.
  - If the retest bar closes below S, the outcome is failure with p0 = 0.
- **Primary:**
  - (i) excess for k = 1;
  - (ii) the hit rate for k = 1 minus the hit rate for k ≥ 2.
- **Trade version** (secondary):
  - Entry at the retest bar's close, only if it closes back on the trend side of the level.
  - Stop = level − 0.10 ADR (at least 0.10 ADR from entry).
  - Target 2R; horizon 48h.
- **Benchmark:** random 1H closes in the trend direction during the same 10-day windows, with the same stop distance and target (5 per real retest).

### M21: one-ADR move from the open
- **Event:** the first 1H bar of a trading day whose high (or low) reaches the day open ± k × ADR, for k = 0.75, **1.00** (primary) and 1.25.
  - Reference P = open ± k × ADR (the level just reached).
  - **Target** T = P ∓ 0.30 ADR (a retrace toward the open).
  - **Failure** S = P ± 0.30 ADR (an extension).
  - p0 = 0.5 by construction.
- **Horizon:** the end of the trading day. Unresolved events are reported separately.
- **Primary:** retrace rate − 0.5 at k = 1.00.
- **Secondary:**
  - k = 0.75 and 1.25;
  - the session of the event;
  - a fade trade: entry at the level, stop 0.30 ADR beyond, target 0.30 ADR, costs applied.
  - **[INTERP]** The fade entry assumes a limit fill at the level. This is optimistic because it ignores gaps through the level, so the trade version is exploratory only.

## 3. Data and splits
| Split | 1H-based questions (M09a, M09b, Z6, Z8, M21) | Daily-based (M09c) |
|---|---|---|
| **Discovery** | 3 Jan 2023 – 28 Jun 2024 (live chart) | 2010 – 2016 |
| **Validation** | 1 Jul 2024 – 16 Dec 2026 (live chart) | 2017 – 2022 |
| **Holdout** | Bar Replay with the replay point at **30 Dec 2022 20:50 UTC**: the 1H history before it (expected about 2019–2022; coverage recorded), with 4H/daily context | 2005 – 2009 |

- **Already-seen note:**
  - The 2023–2026 1H data was used for the PWH/PWL study (weekly), and the 2026 15m data for the zone work.
  - None of those studies measured these specific events, but M09c overlaps the PWH/PWL study. For that reason M09c uses daily data **before 2023 only**.
  - The 2023–2026 PWH/PWL results already exist: "back inside → mid 61%".
- No raw bars are committed.

## 4. Statistics and decisions
- **Report per question:** n, the hit rate, mean p0, the excess with a 90% day-block bootstrap CI (10,000 resamples), the unresolved count, and splits by session, side and year.
- **Primary family** (Holm-corrected, family α = 0.10):
  1. M09a midpoint excess;
  2. M09a opposite-boundary excess;
  3. M09b midpoint excess;
  4. M09c midpoint excess;
  5. Z6 break-rate difference (cluster − single);
  6. Z8 k = 1 excess;
  7. Z8 first − later hit rate;
  8. M21 k = 1.00 retrace rate − 0.5.
- **"Supported"** = same sign in discovery and validation, Holm-significant in validation, and same sign in the holdout.
- **"Tradeable"** additionally requires the trade version's expectancy after costs to be > 0 in both validation and holdout.
- Trade versions, secondary splits and all k values other than the primary are **exploratory**.

## 5. Known risks
- **Martingale null:** gold has had a strong upward drift in 2023–2026. A driftless null favours buy-side targets in up-trending periods. **Mitigation:** report results by side, and the excess computed separately for buys and sells. A result that only appears on one side in a trending period is flagged as possibly drift.
- **Overlap:** M09 events in (a) and (b) can overlap on the same day. Bootstrapping by day handles the dependence.
- **The Bar Replay holdout** depends on 1H loading about 4 years. If coverage is shorter, the holdout is whatever loads, and this is recorded.

## Amendments
- **A1 (18 Dec 2026, 08:25 UK, before any real-data result).** A check of the code on **synthetic random-walk data** (no edge by construction) showed biases in the method as written:
  - Excluding events that don't resolve within the horizon favours the nearer barrier (for example, a "−0.056 excess" on pure noise for the opposite-boundary target).
  - The M21 rule for the bar that first touches the level biased results against the retrace (about −0.07).
  - The Z8 raw hit-rate difference between first and later retests was −0.12 on noise, because their p0 values differ.

  **Fixes** (re-checked on 7 random-walk seeds; the remaining excesses are within noise):
  1. **Probability analyses have no time horizon.** Each event resolves when either barrier is hit, or stays unresolved at the end of the data. Horizons still apply to the trade versions.
  2. **A same-bar tie of T and S counts as 0.5** in the probability analyses. Trades still count a tie as a loss.
  3. **M21:** the reference price is the **close of the bar that first reached the level**, with T and S fixed relative to the level. Touches inside that bar are ignored. If that close is already beyond S or T, the outcome is set (p0 = 0 or 1). The fade trade enters at that close.
  4. **Z8 primary (ii)** becomes the difference in **excess** (hit − p0) between k = 1 and k ≥ 2, not the raw hit-rate difference.
  5. **Z6** compares break rates between two kinds of level and doesn't use the null, so it is unchanged. Its random-walk check showed no difference (+0.005, p = 0.89).
