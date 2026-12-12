# Previous-week high and low (PWH / PWL): what the chart shows (study, 12 Dec 2026)

- **Data:** OANDA:XAUUSD 1H, 2 Jan 2023 – 11 Dec 2026. That is the maximum the chart would load: **205 complete week pairs**.
- **Weeks** run from the Sunday open to the Friday close. Distances are in ADR units (20-day average daily range), so the 2023 and 2026 price levels can be compared.
- This was run in a separate tab, because the user's own tab was in Bar Replay. The symbol in that tab was set back to FX_IDC:XAUUSD.

## 1. How often each side is broken

| | Weeks | Share |
|---|---|---|
| PWH broken | 119 | 58% |
| PWL broken | 80 | 39% |
| Both | 17 | 8% |
| Neither (inside week) | 23 | 11% |

**By year:**

| Year | PWH broken | PWL broken |
|---|---|---|
| 2023 | 51% | 47% |
| 2024 | 57% | 38% |
| 2025 | 75% | 25% |
| 2026 | 49% | 47% |

The upside bias comes from the 2024–25 bull market. **2026 has been close to 50/50.**

## 2. Clues available before or early in the week

| Condition | n | PWH broken | PWL broken |
|---|---|---|---|
| Previous week closed in the **top 25%** of its range | 69 | **88%** | 10% |
| Previous week closed in the middle 50% | 95 | 51% | 40% |
| Previous week closed in the **bottom 25%** | 41 | 24% | **85%** |
| Previous week was an up week | 115 | 77% | 19% |
| Previous week was a down week | 90 | 34% | 64% |
| Week opened above PWH (gap) | 8 | 100% | 13% |

**Once one side is taken, the other is rarely taken the same week:**
- PWL taken after PWH: 5 of 119 (4%).
- PWH taken after PWL: 12 of 80 (15%).
- When both were taken (17 weeks), the low went first in 12.

## 3. When it happens
- **PWH break day:** Monday 59 (including the Sunday-evening open), Tuesday 14, Wednesday 18, Thursday 19, Friday 9.
- **PWL break day:** Monday 38, Tuesday 19, Wednesday 9, Thursday 11, Friday 3.
- **Session of the break:**
  - PWH: late/open 43, Asia 32, New York 27, London 11, gap 6.
  - PWL: late 21, New York 20, Asia 19, London 15, gap 5.
- **Weekly low was set on:** Monday 82 (40%), Friday 40, Wednesday 34, Thursday 26, Tuesday 23.
- **Weekly high was set on:** Friday 70, Monday 48, Thursday 35, Wednesday 27, Tuesday 25.

## 4. What happens after the break (a test you can apply in real time: the daily close, at 22:00 UK)

| After the break, that day closed… | n | Went ≥ 0.5 ADR further | Week closed beyond the level | Reached the previous week's mid | Reached the opposite extreme |
|---|---|---|---|---|---|
| PWH broken, day closed **above** | 68 | **68%** | **68%** | 19% | 6% |
| PWH broken, day closed **back below** | 41 | 41% | 41% | 39% | 7% |
| PWL broken, day closed **below** | 41 | 34% | 59% | 17% | 5% |
| PWL broken, day closed **back above** | 36 | 31% | 33% | **61%** | **28%** |

**Extension beyond the level (ADR units):**
- PWH: median 1.08. Breaks that held had a median of 1.38; failed ones 0.58.
- PWL: median 0.73. Held 1.29; failed 0.38.
- All 33 breaks of less than 0.25 ADR ended the week back inside. This is only known in hindsight, because the size of the break is only known at the end of the week.

## 5. Do PWH, PWL or the mid act as barriers? (first approach vs control levels, distance-matched)

| Level | n | Reaction | Turned before touching | Break |
|---|---|---|---|---|
| PWH | 103 | 46 / 55 | 13 / 19 | **53 / 44** |
| PWL | 84 | 65 / 61 | 23 / 20 | 33 / 37 |
| Previous-week mid | 116 | 65 / 61 | 25 / 19 | 35 / 37 |

(Level / control, %.)

- **PWH behaved more like a breakout level than a barrier** in this sample.
- PWL and the mid were only slightly above control.
- Near-misses at PWH/PWL (n = 34) turned about 0.09 ADR short (about 5–10 points at today's ADR).

## Conclusions
1. **The best clue is where the previous week closed.** A close near its high usually means PWH is taken (88%). A close near its low usually means PWL is taken (85%). Part of this is simple distance, but it is still the most useful prior.
2. **Breaks come early:** about half on Monday, often at the Sunday or Asia open.
3. **The day's close after a break separates continuation from failure:**
   - A daily close beyond the level → continuation about two-thirds of the time.
   - A daily close back inside after a **PWL** break → a return to the previous week's mid in 61% of cases, and to PWH in 28%.
4. **One side per week is the norm.** If one side has been taken, betting on the other side the same week has low odds (4–15%).
5. **PWH/PWL are not special barriers on the first touch.** Use them as targets and as triggers for the daily-close test, not as fade levels.

## Caveats
- 205 weeks over 4 years, with a strong 2024–25 uptrend. The 2026 rows are close to symmetric.
- Results are from 1H bars, so the order of events inside an hour is unknown.
- Not tested as a trading strategy (entries, stops, R).
