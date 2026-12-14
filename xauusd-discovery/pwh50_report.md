# Does price react at the previous week's 50% level? Report (14 Dec 2026)

**Short answer: no evidence that it does.** Over 13 years of 4H data and 4 years of 1H data, the 50% level of last week's range held no more often than 25 ordinary levels drawn in the same weeks. It was not touched more often, it did not produce bigger reactions, and price did not turn just before or after it. The things that are linked to a reaction holding (a close back on the original side, New York hours, high tick volume, a sweep) help just as much at any level, and they do not make money after costs. Rules were fixed in advance in `pwh50_protocol.md`.

## 1. Data
| Timeframe | Bars | From | To | Weeks used |
|---|---|---|---|---|
| 4H | 20,007 | 1 Jan 2014 | 14 Dec 2026 | 656 |
| 1H (main) | 23,375 | 2 Jan 2023 | 14 Dec 2026 | ~202 |
| 15m | 20,576 | 1 Feb 2026 | 14 Dec 2026 | 42 |
| 5m | 20,759 | 30 Aug 2026 | 14 Dec 2026 | 12 (12 touches of 50%: too few) |
| 1m | 21,077 | 22 Nov 2026 | 14 Dec 2026 | 3 to 4 (not analysed) |

- All data is OANDA:XAUUSD, and these are the maximum bars TradingView loads per timeframe on this account (about 20,000).
- Bar Replay reaches back to 2006 but cannot be exported in bulk.
- Raw bars are not stored in the repo.

## 2. Definitions (pre-registered)
- **Level:** last week's low + r × last week's range.
- **Tested ratios:** 23.6, 25, 38.2, **50**, 61.8, 75 and 78.6%.
- **Placebo levels:** 25 ordinary levels, r = 0.10 to 0.90 in steps of 0.02, excluding any within 0.025 of a tested ratio. They come from the same weeks, range and volatility.
- **Touch:** a bar trades through the level, approaching from the side of the previous close. The level is re-armed after price moves 0.3 × ADR away.
- **ADR:** the average daily range of the 14 trading days before the week starts.
- **Hold:** price goes 0.3 × ADR back to the approach side before it goes 0.3 × ADR beyond the level, within 24 hours (6 bars on 4H). The reverse is a **break**.
- **Intrabar rule:** conservative, so ties count as breaks. That is why every level holds a bit under 50%. **The comparison that matters is level versus placebo.**
- **Predictive outcome:** the same race, starting from the touch-bar close, using only what was known at that close.

## 3. Does 50% hold more often than ordinary levels? No.

**1H (2023 to 2026).** Hold rate over all touches, then the difference against placebo with a 95% bootstrap interval (weeks resampled):

| Level | Touches | Hold % | Level − placebo (95% CI) | First touch hold % (n) | Predictive hold % | Weeks touched |
|---|---|---|---|---|---|---|
| 23.6% | 398 | 46.7 | −0.6 (−4.7 to +2.6) | 51.9 (109) | 56.0 | 109 |
| 25% | 403 | 47.0 | −0.3 (−3.6 to +4.3) | 50.9 (112) | 55.0 | 112 |
| 38.2% | 399 | 51.9 | +4.7 (−0.1 to +9.7) | 51.6 (126) | 61.2 | 126 |
| **50%** | **362** | **46.8** | **−0.5 (−6.2 to +4.9)** | **52.2 (118)** | **55.0** | **118** |
| 61.8% | 395 | 44.3 | −2.9 (−8.1 to +2.9) | 48.7 (124) | 53.8 | 124 |
| 75% | 407 | 45.5 | −1.7 (−7.1 to +2.5) | 48.4 (126) | 55.0 | 126 |
| 78.6% | 393 | 44.0 | −3.2 (−8.1 to +0.8) | 39.2 (123) | 53.1 | 123 |
| Placebo (25 levels) | 9,831 | 47.2 | — | 48.8 (2,934) | 56.4 | 95 to 129 each |

- Among the 26 levels (50% plus the 25 placebos), 50% ranks **13th of 26**. Placebo hold rates range from 43.0% to 51.7%.
- First touch at 50%: +3.3 points versus placebo (−4.6 to +9.6), which is not significant.
- 38.2% is the best-looking tested level on 1H (+4.7, interval just touching zero), but on 4H it is −0.7. Seven levels were tested, so one borderline result is expected by chance.

**4H (2014 to 2026, 656 weeks).**

| Level | Hold % vs placebo | Difference (95% CI) | First touch, difference (95% CI) |
|---|---|---|---|
| 50% | 44.4 vs 44.2 | **+0.2 (−2.1 to +2.4)**, n = 1,418 | +1.4 (−2.7 to +4.8), n = 406 |

- The other tested levels range from −0.9 to +1.8, all with intervals crossing zero. The 25% first touch is +5.5 (+0.2 to +10.0), which is borderline and not seen on 1H in the same direction.
- Rank of 50% among the 26: **14th**.

**15m (2026 only, 42 weeks).** 50% held 32.9% versus 49.5% for placebo (−16.6; −28.7 to −4.4; n = 70). In 2026, 50% broke more often than ordinary levels.

## 4. Stability across years, regimes and an out-of-sample split

| Sample | Discovery (first 2/3) | Holdout (last 1/3) |
|---|---|---|
| 1H | +3.8 (−1.9 to +10.4), n = 260 | **−12.0 (−22.1 to −0.8)**, n = 95, from 18 Aug 2025 |
| 4H | +1.0 (−1.9 to +4.6), n = 1,009 | −1.7 (−7.2 to +1.7), n = 409, from 22 Aug 2022 |

- **1H by year, 50% vs placebo:**
  - 2023: 50.6 vs 47.0
  - 2024: 50.0 vs 46.6
  - 2025: 52.6 vs 47.4
  - 2026: **32.9 vs 48.0**
- **4H by year:** 50% beat placebo in 7 of 13 years and lost in 6. That is coin-flip consistency.
- **Volatility (ADR as % of price, terciles):**
  - 1H: low 48.7 vs 46.1, mid 52.0 vs 48.4, high **39.1 vs 47.3**.
  - 4H: low 44.8 vs 43.6, mid 44.3 vs 43.1, high 44.2 vs 46.0.
- **Bullish vs bearish:**
  - 1H, as support (approached from above): 49.7 vs 47.0. As resistance (from below): 42.9 vs 47.5.
  - 4H: 44.7 vs 44.0 and 44.1 vs 44.4.

**Verdict.** The small edge visible in 2023 to 2025 on 1H vanished out of sample and reversed in 2026. The 13-year 4H sample shows nothing.

## 5. How big are the reactions? (1H, medians)
| | 50% level | Placebo levels |
|---|---|---|
| Best move back towards the approach side within 24h (MFE) | 0.43 ADR = 16.1 pts = 0.64% | 0.42 ADR = 17.5 pts |
| Worst move through the level within 24h (MAE) | 0.44 ADR = 16.4 pts | 0.45 ADR |
| Hours until a hold resolves | 3 | 3 |
| Hours until a break resolves | 2 | 2 to 3 |

The median ADR across 2023 to 2026 was 38.5 pts; in 2026 it was often above 100 pts.

## 6. Does price turn slightly before or after 50%?
- **Near misses (1H).** We counted swing highs and lows by distance from the level, in ADR. Within ±0.1 ADR of 50% there were 284 swings; the placebo average was 279. There was no build-up just short of the level and none just beyond it.
- **Turning-point density.** Swings per hour spent near each level:
  - Within ±2% of the range: 50% ranks 15th of 26 on 1H and 3rd of 26 on 4H.
  - Within ±4% of the range: 50% ranks 3rd of 26 on 1H (z ≈ 1.3) and 2nd of 26 on 4H (z ≈ 1.85).
  - On 4H the hint was stronger in 2014 to mid-2020 (rank 1st, z ≈ 2.1) than in mid-2020 to 2026 (rank 7th, z ≈ 0.9).
  - **Reading:** a weak, unstable hint that turns are a little more common in the broad middle of last week's range (on 1H the 46% and 54% bins were the busiest). It is not specific to the exact 50% price, it does not survive correction for testing seven levels, and it does not show up as better holds or bigger reactions.

## 7. Factors: what goes with a hold, and is any of it specific to 50%?

These are predictive hold rates, measured on the placebo touches (large n). The numbers are discovery / holdout. "50% vs placebo" compares the same factor at the 50% level.

| Rank | Factor (known at touch-bar close) | Holds when present | Holds when absent | Stable? | Specific to 50%? |
|---|---|---|---|---|---|
| 1 | Touch bar closes back on the approach side | 68 / 68 | 39 / 39 | Yes | No (50%: 66 vs placebo 68) |
| 2 | Rejection wick over half the bar | 72 / 69 | 53 / 54 | Yes | No (69 vs 71) |
| 3 | New York session (13–17 UK) | 62 / 60 | Asia 49 / 51 | Yes | No (62 vs 62) |
| 4 | London/New York overlap (13–16 UK) | 63 / 58 | 53 / 56 | Weaker in holdout | No (60 vs 62) |
| 5 | Sweep of the 24-bar extreme into the touch | 62 / 62 | 55 / 55 | Yes | No (57 vs 62) |
| 6 | High relative tick volume (over 1.5×) | 61 / 59 | low 49 / 56 | Partly | No (60 vs 60) |
| 7 | Big displacement bar in the last 6 hours | 59 / 60 | 55 / 55 | Yes, small | No |
| 8 | Volatility compression (ATR6/ATR48 under 0.7) | 52 / 52 (fewer holds) | normal 57 / 57 | Yes, small | No |
| — | Approach speed, higher-timeframe trend, touch number, last week's close position, prior-day high/low/open confluence, old support/resistance | — | — | Flip between periods or under 3 points | No |

**Days of the week** (50% vs placebo): Mon 59 vs 54, Tue 52 vs 56, Wed 64 vs 61, Thu 48 vs 56, Fri 45 vs 58. The 50% samples are 44 to 86 touches, so this is noise-level.

**Sessions, all touches, 50% vs placebo:**

| Session | 1H | 4H |
|---|---|---|
| Asia | 45.9 vs 45.2 (n = 61) | 39.7 vs 44.8 |
| London | 34.9 vs 49.8 (n = 43) | 44.5 vs 43.0 |
| New York | 49.4 vs 46.8 (n = 162) | 47.0 vs 44.3 |

The London weakness on 1H is not repeated on 4H. New York is better for every level, not just 50%.

**Interpretation (association, not cause).**
- "Closes back on the approach side" is partly mechanical: such a bar has already moved part of the way to the hold line.
- New York and the overlap carry more volume and two-way trade, so reversals of any size are more common.
- Tick volume counts price updates, not buyers or sellers.
- Nothing here shows institutions defending the 50% level.

## 8. Lower-timeframe footprints
- **15m (2026):** 70 touches of 50%. None of the factors separated holds from breaks at 50% better than at placebo levels. 50% did worse overall.
- **5m:** 12 touches. **1m:** 3 to 4 weeks of data. Too few to analyse.
- **No recurring signature before strong 50% reactions was found.** The earliest useful clues (a close back on the approach side, a rejection wick) appear only at the close of the touch bar, and they work the same at any level.

## 9. Trading test (run although no level edge was found, to check the generic factors)
**Rules:**
- Entry at the touch-bar close in the hold direction.
- Stop 0.3 × ADR beyond the level; target 0.3 × ADR on the hold side; exit after 24 hours if neither is hit.
- Costs: $0.50 round trip, plus $0.20 extra slippage on stop exits.

| Filter | 50%: n, win %, gross $/trade, net R | Placebo: n, win %, gross $/trade, net R |
|---|---|---|
| All touches | 294, 52.7%, −0.75, **−0.051R** | 7,751, 52.8%, −0.08, −0.050R |
| Closed back | 154, 63.0%, −0.59, −0.067R | 4,481, 62.1%, −0.27, −0.053R |
| Closed back + New York | 71, 70.4%, +2.05, +0.009R | 1,639, 66.9%, +0.62, −0.024R |
| Sweep + closed back | 52, 55.8%, −4.48, −0.249R | 1,208, 65.6%, −0.10, −0.021R |

Higher win rates come with smaller wins: gross results are about zero and net results negative. **No entry, stop or target rule is justified.**

## 10. Why the 50% level can look special (explanations, not proven)
1. **Every interior level gets touched.** 50% was touched in 118 weeks; nearby ordinary levels were touched in 116 to 127. About 47% of touches at any level "hold", so a clean-looking reaction appears at 50% roughly one week in four, and just as often at levels nobody draws.
2. **We only see the levels we draw.** A reaction at a drawn line is memorable; the same reaction 10 points away at an undrawn price is invisible (example 50-E).
3. **Hindsight.** Holds that later fail (50-A) and stalls that turn into breaks (50-C) are easy to remember as "reactions".

## 11. Conclusion
- The 50% level of the previous week's range shows **no reliable predictive information** for XAUUSD on OANDA data from 2014 to 2026. Its hold rate equals that of ordinary levels, it ranks mid-pack, the 2023 to 2025 hint failed out of sample, and there is no trading edge after costs.
- The one weak hint is that swing turns are slightly more common in the broad middle of last week's range. It is not specific to the exact 50% price, and it is not tradeable as tested.
- **Most and least effective conditions:** no condition made 50% better than ordinary levels in a stable way. Holds of any kind were more likely with a close back on the approach side, in New York hours, after a sweep and on high tick volume. They were less likely in Asia and after volatility compression. Those are general features of price, not of the 50% level.

## 12. Chart examples (drawn on layout lT6ifFR6, labels start [50-A] to [50-E])
**Selection rule:** the most recent qualifying first touch of 50% between January and June 2026, avoiding weeks already annotated.

| Example | Week | What happened |
|---|---|---|
| 50-A, success | 29 Jun–3 Jul 2026 | Touch Wed 1 Jul 14:00 UK (New York) from below. Turned down 62 pts within 6h, then broke through. |
| 50-B, success | 20–24 Apr 2026 | Touch Mon 20 Apr 00:00 UK from above. Bounced 65 pts within 2h. |
| 50-C, failure | 13–17 Apr 2026 | Touch Mon 13 Apr 06:00 UK (Asia). Stalled on the level, then broke 53 pts higher. |
| 50-D, failure | 15–19 Jun 2026 | Touch Fri 19 Jun 00:00 UK from above. A 28-pt bounce, then a break of 72 pts within 4h. |
| 50-E, placebo | 11–15 May 2026 | An ordinary 56% level bounced 125 pts on Mon 11 May 06:00 UK. The real 50% level broke by 153 pts on Fri 15 May 01:00 UK. |

In January to June 2026, only 4 of 13 first touches of 50% held.
