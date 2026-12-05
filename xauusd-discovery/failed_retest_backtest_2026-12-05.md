# Failed-retest entry backtest, New York 13:00–17:00 UK (5 Dec 2026)

- **Data:** OANDA:XAUUSD 15m, 1 Jul – 4 Dec 2026 (113 trading days).
- **Levels:** London (08–12) high and low; Asia (00–07) high and low.
- **Controls:** the same rules on made-up levels shifted 6–18 points, not within 3 points of a real level (3 per level).
- **Exits:** 2R target; positions still open after 8 hours were closed at market. A stop and target hit in the same 15m candle count as a loss.

## Rules tested

**Variant A: near-miss retest** (no prior break of the level)
1. A 15m candle comes within 2.5 points of the level without crossing it.
2. Within the next 4 candles, a 15m close beyond that candle's opposite extreme (below its low, for a sell at a high), with no cross of the level in between.
3. Enter at that close.

Stops tested:
- **A1:** level + 0.5.
- **A2:** the retest's extreme + 0.5.

**Variant B: sweep, then a failed retest** (the 1 Dec 12:30–13:15 shape)
1. Price trades beyond the level, then a 15m candle closes back inside.
2. A retest comes within 3 points of the level, making a lower high (or higher low) than the sweep.
3. Within 4 candles, a 15m close beyond the retest candle's opposite extreme.
4. Enter at that close. Stop: sweep extreme + 0.5.

## Results

| Variant | Real levels | Control levels |
|---|---|---|
| A1, level stop | n30, 33% won, **−3.8R** | n62, 26% won, −15.6R |
| A2, tight stop | n30, 33% won, **−3.6R** | n62, 31% won, −8.5R |
| B, sweep then retest | n36, 33% won, **−7.3R** | n82, 40% won, −10.6R |
| A1, 14:00–15:30 only | n12, 17% won, −7.2R | n24, 33% won, +1.0R |
| B, 14:00–15:30 only | n19, 37% won, −4.3R | n41, 39% won, −11.2R |

**Median risk:** about 15 points for A and 22 points for B.

## Splits (real levels)

| Split | Result |
|---|---|
| A1, with the 1H trend | n10, +0.3R |
| A1, against the 1H trend | n20, −4.1R |
| B, with the 4H trend | n24, −0.4R |
| B, against the 4H trend | n12, −6.9R |
| B at the Asia low | n10, +2.4R |
| B at the other three levels | each negative |

**1 Dec:** variant A triggered at 13:15. London high 3670.3, retest 3669.4, entry 3653.3, stop 3670.8 (risk 17.5). **Result: +2R.**

## Conclusion
- **The failed-retest entry is not profitable** on 113 days, at any level type, and not in the 14:00–15:30 window either.
- The near-miss turns found in the level study are real, but with stops beyond the level (15–22 points of risk) the follow-through is usually too short to reach 2R.
- **1 Dec was a winning example inside a losing set.**
- **Do not adopt it.** The only non-negative pockets (trend-aligned, Asia-low sweeps) have samples of 10–24: too small, and found after looking at many splits.
