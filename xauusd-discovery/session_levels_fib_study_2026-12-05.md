# Session highs, lows and Fibonacci levels: do they cause reactions? (re-run with the user's hours, 5 Dec 2026)

- **Data:** OANDA:XAUUSD 15m, 22 Jul – 4 Dec 2026 (98 trading days).
- **Sessions (UK time):** Asia 00–07, London 08–12, **gap 12–13**, New York 13–17.

## Levels
For each session: its **high, low and Fibonacci retracements** 0.236, 0.382, **0.5 (mid)**, 0.618 and 0.786. The direction of the retracement follows whether the session's low or high came first.

| Session where the reaction is measured | Levels from |
|---|---|
| Asia | Previous New York and previous London |
| London | Same-day Asia and previous New York |
| Gap | London |
| New York | Same-day Asia and London |

That gives 4,753 levels.

**Control levels:** random shifts of 6–18 points, not within 2 points of any real level. The comparison is **distance-matched**: control rates are weighted to match how far from the session open the real levels sat, in ATR units.

**Outcome on the first approach (within 3 points):**
- **Turned short:** turned without touching and moved 15 points away.
- **Touch and reject:** touched, then moved 15 points away.
- **Break:** a 15m close beyond the level by more than 0.5 × ATR15.

## Results: level vs control (%)

| Level / split | n | Reaction | Turned short | Touch and reject | Break |
|---|---|---|---|---|---|
| All levels | 1946 | 72 / 80 | 22 / 19 | 50 / 61 | 27 / 19 |
| Session highs | 254 | 74 / 81 | **25 / 17** | — | 25 / 18 |
| Session lows | 254 | 77 / 83 | 23 / 23 | — | 21 / 15 |
| Fib 0.236 | 328 | 72 / 80 | 23 / 17 | — | 27 / 19 |
| Fib 0.382 | 314 | 70 / 82 | 22 / 16 | — | 30 / 17 |
| **Fib 0.5 (mid)** | 296 | 72 / 78 | 21 / 19 | — | 28 / 21 |
| Fib 0.618 | 267 | 67 / 74 | 20 / 23 | — | 32 / 26 |
| Fib 0.786 | 233 | 72 / 78 | 21 / 19 | — | 26 / 22 |
| Measured in London | 388 | 61 / 69 | 21 / 18 | — | 38 / 31 |
| Measured in the gap | 309 | 78 / 87 | 19 / 22 | — | 22 / 13 |
| Measured in New York | 622 | 83 / 90 | 24 / 18 | — | 16 / 9 |
| Measured in Asia | 627 | 63 / 74 | 22 / 19 | — | 34 / 26 |
| New York: London high/low | 105 | 88 / 90 | **31 / 21** | — | 11 / 8 |
| New York: London fibs | 267 | 80 / 89 | 22 / 20 | — | 20 / 10 |
| New York: Asia high/low | 62 | 85 / 92 | 18 / 10 | — | 13 / 7 |
| New York: Asia fibs | 188 | 84 / 89 | 24 / 18 | — | 15 / 11 |
| New York, approach 13:00–14:00 | 454 | 81 / 89 | 21 / 18 | 60 / 70 | 19 / 11 |
| **New York, approach 14:00–15:30** | 116 | 94 / 95 | **36 / 16** | 58 / 79 | 6 / 4 |
| New York, approach 15:30–17:00 | 52 | 75 / 85 | 17 / 25 | — | 21 / 10 |
| Slow approach (move under 1.5 ATR in the last hour) | 1174 | 73 / 78 | 24 / 24 | — | 26 / 21 |
| Fast approach (move of at least 3 ATR) | 135 | 79 / 91 | 13 / 13 | — | 21 / 9 |
| Another level within 2 points | 680 | 66 / 80 | 23 / 19 | — | 32 / 19 |
| Reaction with the 1H trend | 1115 | 71 / 77 | 24 / 21 | — | 27 / 22 |
| Reaction against the 1H trend | 831 | 72 / 83 | 19 / 17 | — | 28 / 16 |

**Near-miss depth** at session highs and lows (n = 120 turned-short cases): median **1.7 points** short of the level; middle half of cases 0.7–2.4 points.

## Gap hour (12:00–13:00) beyond London's high or low

| Event | Days | New York goes beyond London's extreme again | New York goes beyond the gap extreme |
|---|---|---|---|
| Gap above London high | 40 | **34 (85%)** | 27 (68%) |
| …and the gap's last 15m candle closed back below | 22 | 16 (73%) | 14 (64%) |
| Gap below London low | 36 | **33 (92%)** | 26 (72%) |
| …and the gap closed back above | 16 | — | 10 (63%) |
| No gap break above (baseline) | 58 | 23 (40%) | — |

- **Exceptions (New York did not re-cross): 9 days.** 22 Jul, 3 Aug, 20 Aug, 11 Sep, 21 Sep, 1 Oct, 6 Oct, 28 Oct and **1 Dec**.
  - All 9 had the gap candle closing back inside. Of 38 such close-backs, 9 (24%) did not re-cross.
- **Trend made no difference:** continuation was 80–100% in every 1H/4H combination.

## Conclusions
1. **Fib levels, including the 0.5 mid, did not react more often than control prices.** Their break rates were higher (0.382 and 0.618 most of all).
2. **Session levels in general did not produce more reactions either.** Gold reacts at about 80% of arbitrary prices.
3. **The repeatable effect is about where price turns, at session highs and lows:**
   - Price turns about 1–2.5 points **before** them more often than at control prices.
   - The effect is strongest in New York between **14:00 and 15:30**: 36% vs 16%, n = 116, which is about 3.5 standard errors.
4. **The 1 Dec pattern is the exception, not the rule.** When the gap hour breaks London's high or low, New York usually breaks it again: 85–92% of the time, or 73% when the gap closed back inside.

## Why (hypotheses, not shown by the data)
- **Session highs and lows are the most-watched levels.** Orders placed just in front of them could explain turns 1–2 points short.
- **Different brokers' prices** turn a line into a band of a few points.
- **The 14:00–15:30 window covers the US open and US data,** when the most participants arrive. That is when visible levels plausibly matter most.
- **Fib levels sit inside ranges that have already traded,** so price may pass through them easily. This would also explain their higher break rates. Unverified.
- **Caveat on the controls:** they are kept away from all levels, so they sit in "empty" price areas. That design may make real levels look worse than they are.

## Practical rules (proposed)
- **Draw session highs and lows as bands** that extend 2.5 points toward price.
- **Do not trade fib or mid levels on their own.**
- **In New York 14:00–15:30, give near-miss turns at London and Asia highs and lows extra attention.** A failed-retest trigger is still to be backtested.
- **After a gap-hour break of London's high or low, expect continuation, not reversal,** unless New York shows a failed retest.
