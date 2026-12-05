# Do Asia/London/New York highs, lows and midpoints cause reactions? (study, 5 Dec 2026)

- **Data:** OANDA:XAUUSD 15m, 22 Jul – 4 Dec 2026 (98 trading days). 1H trend from the 1H BOS rule.
- **Sessions (UK time):** Asia 00–07, London 07–12, New York 12–21.

## Levels tested

| Session where the reaction is measured | Levels |
|---|---|
| Asia | Previous New York and previous London: high, mid, low |
| London | Same-day Asia and previous New York: high, mid, low |
| New York | Same-day Asia and same-day London: high, mid, low |

That is 1,746 level-sessions in total.

## Test 1: where do 15m swing highs and lows form, relative to the levels?
Each turning point (15m pivot, 2 bars each side) was measured as a signed distance to every level in its session. The result was compared with control levels shifted 8–20 points away (20 random repetitions).

- **Swing highs:** slightly more turns 3–5 points **below** a level (×1.22 vs control) and exactly at it (×1.26). Elsewhere it was close to ×1.0.
- **Swing lows:** no consistent effect (×0.8–1.2, noisy).
- **By level type:**
  - **Midpoints:** swing highs turning 1–5 points short of a mid ×1.41; lows ×0.80.
  - **Lows:** swing lows turning 1–5 points short ×1.23.
  - **Highs:** ×1.06.
- **Reading:** at most a weak effect, about the size of the noise (roughly 60 counts per bin).

## Test 2: what happens on the first approach (within 3 points) to each level?

**Outcomes:**
- **turnShort:** turned before touching and moved 15 points away.
- **touchReject:** touched, then moved 15 points away.
- **break:** 15m close beyond the level by more than 0.5 × ATR15.

| Group | n | Any reaction | Turned short | Break |
|---|---|---|---|---|
| **Session levels** | 744 | 73% | 22% | 27% |
| **Control levels** | 794 | 76% | 19% | 23% |

**Session levels did not react more often than arbitrary nearby levels.** Gold moves 15 points away from most levels most of the time.

## Splits (level vs control)

| Split | Level: reaction / turned short | Control: reaction / turned short |
|---|---|---|
| Reaction in the direction of the 1H trend | 71% / 22% | 76% / 21% |
| Reaction against the 1H trend | 75% / 21% | 76% / 18% |
| High levels | 74% / 21% | 78% / 20% |
| Midpoint levels | 68% / 23% | 72% / 16% |
| Low levels | 76% / 21% | 78% / 22% |
| Measured in London | 59% / 19% (41% break) | 66% / 20% |
| Measured in New York | 84% / 24% | 86% / 20% |
| Measured in Asia | 68% / 21% | 71% / 18% |
| New York, approach 12:00–13:30 | 80% / 20% | 86% / 17% |
| New York, approach 13:30–15:30 | 91% / 26% | 86% / 22% |
| New York, approach after 15:30 (n = 41) | 95% / 39% | 86% / 24% |
| London levels in New York (all) | 83% / **25%** (n = 184) | 85% / **15%** (n = 165) |
| London high/low in New York | 86% / **26%** (n = 122) | 90% / **17%** (n = 115) |
| London mid in New York | 77% / 23% (n = 62) | 76% / 12% (n = 50) |
| Asia mid in New York | 88% / 27% (n = 48) | 90% / 20% (n = 51) |

## Findings
1. **Session levels do not make a reaction more likely.** Reaction rates match control levels; in this market almost any level gets a 15-point bounce.
2. **They may shift where price turns: slightly earlier, within about 3 points before the level.** In New York, London levels show "turned before touching" in 25% of approaches vs 15% for controls (z ≈ 2.3). This is the strongest result, and it is still marginal given the number of splits checked.
3. **"When" is mostly about the session, not the level:**
   - In New York, reversals happen at levels and controls alike (84–86%).
   - In London, levels break more often (41%), consistent with London being the expansion session in this sample.
4. **The 1H trend made no difference** to reaction rates at levels.

## The 1 Dec example (checked)
- London high 3670.3 (11:30).
- **New York did cross it:** 12:30 high 3677.6 (+7.3), with the 15m candle closing back inside at 3665.3.
- **Two failed retests from below:** 12:45 high 3668.3 (2.0 short) and **13:00 high 3669.4 (0.9 short)**. Then the decline began at 13:15.
- **If New York is counted from the US open (13:30 UK), price never got back to the London high.**
- **The full pattern is:** sweep above the London high, close back inside, a retest that falls short, then a reversal.

## Why it might happen (hypotheses, not shown by the data)
- **Visible levels attract orders.** Stops may sit beyond highs and lows (sweeps), and limit orders may sit just in front of them, so price turns short.
- **Feeds differ.** Brokers' prices and spreads differ by a few tenths to over a point, so "the level" is a band, not a line.
- **Midpoints** may act as a balance point for the earlier session's range.
- **Hindsight and selection bias.** Hits at levels are memorable; equal reactions at arbitrary prices go unnoticed. The control test exists to correct for this.

## Practical rules (proposed, to be tested before use)
- Treat London's high and low as **3-point bands** in New York, extending toward price, not as exact lines.
- Add a **"failed retest" trigger** to test:
  1. Price sweeps beyond the level and the 15m candle closes back inside.
  2. A retest stops 0–3 points short of the level.
  3. A 15m candle closes beyond the retest candle's opposite extreme.
- Never take a reaction at a session level as evidence on its own; compare it with the control rate (about 76%).
