# Previous-week 50% level study: pre-registered protocol (14 Dec 2026, written before any results)

**Question.** Does price react at the 50% retracement of the previous week's range (PWL to PWH) more than it reacts at other levels? The aim is to **disprove** the observation if the evidence allows.

## Data
- Feed: OANDA:XAUUSD on TradingView only.
- Main sample: 1H bars, as much history as loads.
- Long check: 4H bars, as much history as loads (coarser, used only to see whether results hold over more years).
- Footprints: 15m, 5m and 1m, only for touches inside whatever history those timeframes load. Descriptive only.
- Raw bars are not saved to the repo.

## Weeks and levels
- Trading day = date of (New York time + 7 h), so a day ends at 17:00 New York. Week = Monday of the trading day (the same rule as the 205-week study).
- R = PWH − PWL. Level at ratio r: L = PWL + r × R.
- **Tested ratios:** 0.236, 0.25, 0.382, 0.5, 0.618, 0.75, 0.786.
- **Placebo grid:** r = 0.10, 0.12, … 0.90, dropping any r within 0.025 of a tested ratio. These are ordinary levels from the same weeks, the same volatility and the same range, so distance and regime are matched by construction.
- **ADR** = average high-low range of the 14 completed trading days before the week opens. It is fixed for the whole week, so it uses no future data.

## Touch
- A 1H bar touches L if low ≤ L ≤ high.
- Approach side = the side of L where the previous bar closed.
- If the week's first bar opens on the other side of L from last week's close (a gap through L), that crossing is not a touch.
- After a touch, the next touch counts only after price has moved at least 0.3 × ADR away from L. Touches are numbered 1, 2, 3+.

## Outcome (fixed before testing)
- **Reaction (holds)** = price moves 0.30 × ADR back to the approach side of L before it moves 0.30 × ADR beyond L.
- **Break** = the reverse.
- **Unresolved** = neither happens within 24 1H bars.
- Conservative intrabar rules:
  - On the touch bar, only the move beyond L counts.
  - On a later bar that hits both thresholds, the result counts as a break.
- Without any level effect, a symmetric race would hold about 50% of the time. Because the intrabar rules lean towards "break", **the fair test is level versus placebo, not level versus 50%.**
- Also recorded for each touch:
  - MFE back towards the approach side and MAE beyond L over 24 bars, in ADR, in points and in % of price.
  - The number of bars until the race resolves.

**Predictive version.** This one has no look-ahead. The same race starts from the close of the touch bar and uses only features known at that close.

## Independent check (no touch definition)
- **Turning-point density:** every 1H swing high and low (3 bars on each side) of the current week, mapped to r. The number of turns in each r bin is divided by the number of hours price spent in that bin.
- Is the 0.48 to 0.52 bin higher than its neighbours?
- Near misses: for swings within 0.15 × R of 50%, the distance from the exact 50% level, in ADR.

## Features (all known at the touch-bar close)
1. Rejection: touch bar closes back on the approach side; wick as a fraction of bar range.
2. Relative tick volume: touch-bar volume ÷ mean of the previous 20 bars. Tick volume is a count of price changes, not buyers or sellers.
3. Sweep: in the touch bar or the 2 bars before it, price went beyond the previous 24-bar extreme in the approach direction and closed back inside.
4. Volatility compression: ATR over 6 bars ÷ ATR over 48 bars, before the touch.
5. Approach speed: distance covered in the 6 bars before the touch ÷ ADR. Displacement: the largest bar range in those 6 bars ÷ ATR over 48 bars.
6. Higher-timeframe trend: the sign of (week open − the close 20 trading days earlier). "Aligned" means the reaction direction agrees with that trend.
7. Confluence: the previous trading day's high, low or open, or the current day's open, lies within 0.1 × ADR of L.
8. Last week's close position (top, middle or bottom quarter), and whether price approaches L from the side where last week closed.
9. Old support and resistance: the number of 1H swing points in the 8 weeks before, within 0.1 × ADR of L.
10. Session of the touch (UK time):
    - Asia 01–07, London 08–12, gap 12–13, New York 13–17, other.
    - The first hour of each session is flagged.
    - The 13–16 London/New York overlap is flagged.
    - Weekday.
11. Touch number. 12. Approach direction: from above = support test; from below = resistance test.

Every feature is also measured on placebo touches. A feature that helps placebo levels just as much is a general price feature, not a 50% feature.

## Validation
- Chronological split: the first 2/3 of weeks is the discovery set; the last 1/3 is the holdout. Each rule chosen in discovery is run once on the holdout.
- Splits by year and by volatility regime (ADR terciles).
- Statistics:
  - Two-proportion tests.
  - Confidence intervals from a bootstrap that resamples whole weeks.
  - The 50% result ranked against the placebo grid.
  - Many features are tested, so p-values are read with that in mind (about 1 in 20 tests will look "significant" by chance).

## Trading test (only if a holdout-confirmed edge exists)
- Entry at the touch-bar close in the reaction direction. Stop 0.30 × ADR beyond L. Target 0.30 × ADR back from L, plus variants.
- Costs: $0.50 round trip, plus $0.20 extra slippage on stop exits (as in phase 2).

## What would count as support for the observation
In both discovery and holdout, the 50% hold rate beats the placebo rate by a margin larger than the bootstrap interval, and 50% ranks near the top of the placebo grid. Anything less is reported as no evidence.
