# Batch 3 report: the book's core trend claims (M01, M02, M03, M05)

**Protocol:** `batch3_core_protocol.md`. **Code:** `batch3_core_code.js`.
**Run:** 18 Dec 2026, about 08:55 UK, on live-chart bars already loaded (4H from 2014, 1H from 2023). The chart wasn't touched.

**Method:** each claim is a "which comes first" question, compared with what a driftless random walk would give from the same price (p0). The random-walk check on synthetic data passed before any real data was used.

## Primary results (4H)
| # | Claim (book) | What we measured | Discovery 2014–18 | Validation 2019–22 | Verdict |
|---|---|---|---|---|---|
| 1 | **M01a** About 80% of reversal attempts in a strong trend fail | After 20+ bars above the EMA, the first bear trend bar closing below the prior low: P(a new 20-bar high before a 1 ATR drop) | n 102: **39.2%** vs chance 37.2% (excess +0.02, p 0.65) | n 75: **30.0%** vs 35.3% (−0.05, p 0.29) | **Not supported** |
| 2 | **M01b** About 80% of tight-range breakouts fail | After a 20-bar range ≤ 3 ATR, the first close beyond it: P(back to the midpoint before a measured move) | n 22: 59.1% vs 55.1% (+0.04) | n 26: 46.2% vs 47.4% (−0.01) | **Not supported** (small n) |
| 3 | **M02** In spikes, the odds of +1 ATR before −1 ATR with the move are about 60% | 3 strong trend bars in a row | n 95: **51.1%** (p 0.87) | n 93: **51.6%** (p 0.77) | **Not supported** |
| 4 | M02: spikes better than ranges | Spike hit − range hit | +0.004 | −0.010 | **Not supported** |
| 5 | **M03** Corrections come in two legs | After 20+ bars above the EMA, the first close below it, then the first bounce: P(a lower low before a new trend high) | n 115: 56.5% vs chance 58.0% (−0.015) | n 84: 66.1% vs 62.3% (+0.04, p 0.40) | **Not supported** |
| 6 | **M05** After 4+ trend bars in a row, the first counter-trend entry fails | The first close beyond the prior bar against the run: P(1 ATR in its favour first) | n 25: 36.0% (excess −0.14, p 0.15) | n 19: 36.8% (−0.13, p 0.23) | **Not supported** (right direction, tiny n) |
| 7 | M05: the second entry is better than the first | Second hit − first hit | n 19/25: +0.14 | n 13/19: +0.06 | **Not supported** (right direction, tiny n) |

**None passed the Holm-corrected threshold in validation** (the smallest p was 0.23).

## Exploratory: the same tests on 1H (2023 – mid 2024 / mid 2024 – Dec 2026)
| Claim | Discovery | Validation |
|---|---|---|
| M01a (trend resumes first) | 40.7% vs 34.4% (+0.06, p 0.15) | 39.3% vs 36.3% (+0.03, p 0.40) |
| M01b (breakout fails to the midpoint) | 38.7% vs 47.1% (−0.08) | 44.9% vs 50.3% (−0.05) |
| M02 spike | 45.8% | 50.0% |
| M02 spike − range | −0.09 | +0.01 |
| M03 second leg | 59.4% vs 55.9% (+0.04) | 57.8% vs 60.3% (−0.03) |
| M05 first entry | 44.0% (n 25) | 47.1% (n 34) |
| M05 second − first | +0.15 (n 16) | +0.09 (n 18) |

## Reading
1. **The book's headline numbers don't appear on gold under clear, fixed definitions.**
   - Reversal attempts in strong trends were followed by a new trend high about 30–41% of the time, close to the random-walk rate (34–37%). The author's "80% fail" isn't seen here.
   - Tight-range breakouts went back to the midpoint about as often as chance. If anything they **continued** slightly more often on 1H (−0.05 to −0.08). That matches our live-logger observation that session-extreme breaks on gold tend to continue.
   - Three-bar spikes gave **50–52%** odds of a 1 ATR follow-through, not 60%.
   - Second legs after the first EMA break happened at the chance rate.
2. **One idea pointed the book's way every time: M05, first vs second entry.** Fading the end of a 4+ bar run failed more often than chance (36–47% vs 50%), and the second attempt did better than the first in all four splits (+0.06 to +0.15). But there were only 13–34 events per split, and no single result was significant. It stays a **candidate**, not a finding. A larger sample needs 15m data (Bar Replay windows) or pooled timeframes. That would be a new protocol.
3. **The author's numbers depend on definitions.** He says so himself. Our definitions are one reasonable, mechanical version. A discretionary reader could pick events differently, but such a selection can't be tested without hindsight.

## Holdout (4H, 2023 – 16 Dec 2026): opened once, after the verdicts above were committed (commit ab16f79)
| # | Test | Holdout |
|---|---|---|
| 1 | M01a | n 85: 37.6% vs chance 35.2% (+0.03, p 0.64) |
| 2 | M01b | n 27: 44.4% vs 52.1% (−0.08) |
| 3 | M02 spike | n 80: 47.5% |
| 4 | M02 spike − range | +0.01 |
| 5 | M03 | n 96: 54.7% vs 61.0% (−0.06, p 0.18) |
| 6 | M05 first entry | n 17: 41.2% (−0.09) |
| 7 | **M05 second − first** | **n 10/17: −0.31** (second entries 10%, first 41%) |

The holdout agrees that **M01–M03 are indistinguishable from chance**. **The M05 "second entry is better" pattern reversed** in the holdout (tiny sample), so the candidate from the reading section above is weakened. The first-entry-fails part was again below 50%, but not significantly.

## Final verdicts
**None of the book's core quantitative trend claims holds on OANDA:XAUUSD 4H or 1H under mechanical definitions:**
- 80% of reversal attempts fail;
- 80% of breakouts fail;
- 60% odds in spikes;
- two-leg corrections;
- second entries better.

Across 12 years of 4H data, gold's moves after these patterns match a random walk. The only consistent hint is that fading the end of a 4+ bar run tends to lose (36–47% across five splits). That is "don't fight a run". It's weak, with small samples, and its natural form ("join the run") wasn't tested here. It's a candidate for M06 in Batch 5.
