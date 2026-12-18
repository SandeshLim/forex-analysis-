# PWH/PWL phase 2: can the weekly-close signal be traded? (12 Dec 2026)

**Goal:** try to disprove the edge. The protocol was fixed before testing (`pwhl_phase2_protocol.md`).

**Data:**
- **1H:** OANDA:XAUUSD, 2 Jan 2023 – 11 Dec 2026. 23,362 bars, 1,019 trading days, 206 weeks, 205 week pairs.
- **Daily:** 20 Nov 2000 – 11 Dec 2026, 1,355 week pairs. Used as a second, longer test.
- All of it was analysed in the browser; the raw bars were not exported or committed.

**Signal:** the previous week closed in its top quarter (long, target PWH) or its bottom quarter (short, target PWL).

## Verdict
**No robust, tradeable edge was found after costs.**
- The signal predicts that the target gets **touched**, but the target sits so close to the week open that it cannot be traded for a meaningful reward.
- The trade versions mostly reproduce gold's long-term upward drift.
- A small **long-side momentum effect** remains: weeks after a top-quarter close did better as longs than other weeks did. That effect is not statistically reliable, and it disappeared in 2008–2018.

## Q12: reconciliation (DST-aware trading days)
Weeks were built from New York 17:00 trading days, with UK sessions from Europe/London local time. This **reproduces phase 1 exactly:**
- 205 week pairs.
- PWH broken 119, PWL 80, both 17, inside 23.
- Top quarter: 61/69 broke PWH, 7 broke PWL.
- Bottom quarter: 35/41 broke PWL, 10 broke PWH.
- When both sides broke, the high came first 5 times and the low 12.
- PWL after PWH: 5/119. PWH after PWL: 12/80.
- No bar broke both PWH and PWL. 11 holiday weeks have 4 trading days.
- **Over 26 years of daily bars, the pattern holds:** top quarter → PWH 403/458 (88%); bottom quarter → PWL 240/301 (80%).

## Q1 / Q6: distance and excursion (1H, 108 signal weeks with ADR; 94 hit, 87%)
- **The target is close.** Median distance from the week open is **0.25 ADR**; middle half 0.13–0.44. In 8 weeks the open was already beyond the target.
- **Adverse excursion before the target (hit weeks):**
  - Median 0.17 ADR (about $9).
  - 75th percentile 0.48; 90th percentile 0.86 (about $35); maximum 1.45 ADR.
- **Missed weeks (14):** median adverse excursion over the whole week 1.44 ADR.
- **Time to target:** median 6 hours; 75th percentile 29 hours.

## Q2: sessions
- **Day the target was hit:** Monday 62, Tuesday 13, Wednesday 8, Thursday 8, Friday 3.
- **Session of the hit:** Sunday/late (17:00–01:00) 36, Asia 33, New York 14, London 6, 07:00 4, gap 1.
- **"Launch" (the extreme before the hit):** Monday in 83/94. 39 launched from the week's very first bar. Sessions: late 49, Asia 22, New York 12, London 9.
- **Reading:** this is mostly the weekly open plus Asia, and it is finished before London or New York open.

## Q3: Asia sweep first?
**No.**
- 64 of 94 targets were hit before or during that day's Asia session.
- Of the 30 hit later, only 7 swept the Asia extreme first.

## Q4: patterns before the move
Measured at the launch bar, against all bars:
- Tick volume at least 2× the 20-bar average: 16% vs 11%.
- A bar of at least 2× ATR within the next 3 bars: 26% vs 16%.

This is weak, and the launch point is only known in hindsight, so it is **not usable** as a signal.

## Q5: weekly open revisited
After price had moved 0.25 ADR away, it came back to the weekly open before the target in 44 of 94 weeks (47%).

## Q10: is it more than proximity?
Hit rates compared with non-signal sides at the same distance (ADR bins; overlap is limited because signal weeks almost always sit very close to the target):
- **Overall:** signal 59/68 (86.8%) vs 70.2% expected.
- **Distance 0.3–0.5 ADR:** 26/27 vs 12/20.
- **Distance 0.5–0.75:** 8/12 vs 21/36.
- **Distance 0.75–1.0:** 6/8 vs 25/47.

So the close position adds some information about **touching** the level, beyond distance alone. Samples are small.

## Q7 / Q8: strategies (1H)
Common settings: 1 ADR stop; costs $0.50 per round trip + $0.20 extra on stop exits; same-bar stop-and-target counted as a loss (this never occurred).

| Strategy | TP 2R | TP 3R | TP 5R | TP at PWH/PWL |
|---|---|---|---|---|
| S1: week-open entry toward the target (n = 108) | +22.6R (0.21/trade) | +14.8R | +19.1R | qualified once (target < 1R) |
| Always long on the same weeks | +21.6R | +20.8R | — | — |
| S1, longs only (n = 67) | +23.2R | +21.7R | — | — |
| S1, shorts only (n = 41) | −0.6R | −6.9R | — | — |
| S0: toward the nearer extreme, every week (n = 201) | +45.1R | +37.5R | +47.6R | +2.3R (n = 14) |
| Always long, all weeks (n = 201) | +38.7R | +34.2R | — | — |
| Always short, all weeks | −27.6R | −38.9R | — | — |
| S2: Asia-sweep entry (n = 41), 2023–24 | +7.9R | +0.2R | +6.2R | −2.6R |
| S2: Asia-sweep entry, 2025–26 | **−1.7R** | **−12.8R** | **−16.8R** | −9.7R |
| S3: daily-close failure (n = 71) | −3.0R | −10.3R | −8.0R | −4.4R |

- **Permutation test (S1, TP 2R):** keeping the same mix of 67 longs and 41 shorts but assigning them to random weeks gives **p = 0.088**. A 50/50 random direction gives p = 0.042.
- **Costs:** doubling them to $1 removes only 1–2.7R, because a 1 ADR stop is $30–90. Costs are not the deciding factor here.

## Q9: splits (S1, TP 2R vs always long on the same weeks)

| Split | S1 | Always long |
|---|---|---|
| 2023 | +3.8R | +3.0R |
| 2024 | +8.8R | +13.6R |
| 2025 | +5.6R | +11.9R |
| 2026 | +4.4R | −6.9R |
| Bull regime | +16.6R | +27.6R |
| Bear regime | +5.1R | −6.7R |
| Low volatility | +20.3R | +22.0R |
| Medium volatility | −2.7R | +5.3R |
| High volatility | +5.0R | −5.7R |

In 2026, shorts made +6.5R (n = 13) and longs −2.1R (n = 16). The samples are small.

## Q11: out-of-sample (1H; in-sample 2023–24, out-of-sample 2025–26)

| Strategy | In-sample | Out-of-sample |
|---|---|---|
| S1 TP 2R | +12.6R | +10.0R |
| S1 TP 3R | +13.3R | **+1.5R** |
| S1 TP 5R | +11.3R | +7.8R |
| S2 | positive | **negative at every target** |
| S3 TP 2R / 3R / 5R | −3.1 / −16.5 / −19.2R | 0.0 / +6.1 / +11.2R |

S3 flips sign between the two periods, so it is unstable.

## 26-year daily test (the strongest attempt to disprove)
- **Cost:** 0.015% of price per round trip, plus 40% extra on stop exits.
- **Same-day ambiguity:** 2 cases, counted as losses.

| Test | TP 2R | TP 3R |
|---|---|---|
| S1 (n = 759) | 0.085R/trade, t = 2.0 | 0.099R, t = 2.1 |
| Always long (n = 1355) | **0.106R** | **0.125R** |
| Always short | −0.130R | −0.131R |
| Long after a top-quarter close vs other longs | 0.186 vs 0.065 (z = 1.77) | 0.218 vs 0.077 (z = 1.87) |
| Short after a bottom-quarter close vs other shorts | −0.068 vs −0.148 (z = 1.11) | −0.081 vs −0.146 (z = 0.84) |

**By era (S1 TP 2R, average R per trade; "long-top" = longs after a top-quarter close):**

| Era | S1 | Long-top vs other longs |
|---|---|---|
| 2001–07 | 0.102 | 0.298 vs 0.150 |
| **2008–12** | **0.003** | **−0.047 vs 0.094** |
| **2013–18** | **0.004** | **−0.034 vs −0.031** |
| 2019–22 | 0.192 | 0.444 vs −0.011 |
| 2023–26 | 0.174 | 0.284 vs 0.124 |
| Bull regime | 0.132 | — |
| Bear regime | **−0.012** | — |

## Conclusions
1. **What the signal predicts is a touch, not a trade.** The touch happens 87–88% of the time, but the target is about 0.25 ADR away and usually reached on Monday within hours. A risk-defined trade with a stop beyond normal noise (about 1 ADR) cannot capture it with a reward of 1R or more.
2. **The R-multiple versions earn about what gold's upward drift earned.**
   - S1 is roughly equal to always-long on 1H, and below always-long on 26 years of daily data.
   - The short side is not profitable after costs.
3. **The only remaining candidate is long-side weekly momentum** (buy the week after a top-quarter close).
   - About +0.12–0.14R per trade better than other long weeks (z ≈ 1.8 over 26 years).
   - **It failed in 2008–2018**, and it was found after looking at this data, so it is a hypothesis for live forward-testing, not a proven edge.
4. **S2 (Asia-sweep entry) and S3 (daily-close failure) are rejected:** S2 is negative out-of-sample, and S3 is unstable.

## Limitations
- 1H data only reaches back to 2023. The longer test uses daily bars, which cannot show the order of events within a day.
- Costs are assumptions, not broker fills.
- Weekend gaps are included in the week-open entry.


> **Note (18 Dec 2026):** the "close back inside → reached mid" rates should be read alongside a random-walk geometry check. In `price-action-book/tests/batch2_levels_report.md` (M09c, daily data 2010–2022), failed breaks of last week's range reached the midpoint at almost exactly the rate a driftless random walk would give from the same price (excess −0.001 to +0.059, not significant out of sample). The midpoint is often just the nearer level.
