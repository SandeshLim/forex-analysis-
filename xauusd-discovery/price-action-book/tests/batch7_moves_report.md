# Batch 7 report: measured moves, three pushes, strength checklist

Protocol: `batch7_moves_protocol.md` (pre-registered; amendment A1 = random-walk check, nothing to fix). Code: `batch7_moves_code.js`.
Instrument OANDA:XAUUSD, 15m. Probability tests only; no costs, no trades.

Reading the numbers: **excess** = hit rate − what a random walk would give from the same point. +0.05 means right 5 percentage points more often than chance. For M12 the numbers are differences in continuation rates between groups of days.

## Discovery: 3 Feb – 16 Dec 2026 (live 15m)
| Test | Book expects | n | Estimate | 90% CI | p |
|---|---|---|---|---|---|
| M08a spike → measured move before spike start | > 0 | 98 | −0.043 | −0.120 to 0.037 | 0.37 |
| M08b reversal at the measured move vs placebo levels (0.75×, 1.25×) | > 0 | 36 at 1.0× | +0.078 | −0.011 to 0.163 | 0.15 |
| B8a third push → counter-trend break | > 0 | 276 | −0.004 | −0.052 to 0.046 | 0.94 |
| B8b third push minus second push | > 0 | 276 vs 723 | +0.003 | −0.053 to 0.060 | 0.92 |
| B8c shrinking stairs minus not (third push) | > 0 | 163 vs 113 | +0.001 | −0.099 to 0.102 | 0.98 |
| M12a strong checklist (≥ 6) minus weak (≤ 3), NY first 2 hours | > 0 | 29 vs 130 days | −0.101 | −0.264 to 0.069 | 0.32 |
| M12b M12a minus the same split by plain move size | > 0 | 226 days | −0.069 | −0.219 to 0.082 | 0.45 |

Descriptive (2026):
- Spikes reached the measured move before returning to their start 40% of the time (chance from the entry point: 44%).
- Reversal excess at the three levels: 0.75× +0.037, 1.0× +0.042, 1.25× −0.108.
- Push excess by count: two pushes −0.007 (723), three −0.004 (276), four or more +0.060 (124).
- **The NY first-2-hour direction carried to the day's close only 42% of the time** (up days 37%, down days 47%). Continuation rate by checklist score: 0–3 45%, 4–5 40%, 6–9 35%.
- London version (exploratory): M12a +0.008; London's first 2 hours continued 58% of the time.

## Validation: 2024 and 2025 (15m replay loads)
| Test | n | Estimate | 90% CI | p | 2024 / 2025 |
|---|---|---|---|---|---|
| M08a | 224 | −0.018 | −0.070 to 0.034 | 0.56 | −0.002 / −0.036 |
| M08b | 92 at 1.0× | −0.007 | −0.078 to 0.065 | 0.88 | |
| B8a | 581 | **−0.051** | −0.085 to −0.017 | **0.016** | −0.075 / −0.029 |
| B8b | 581 vs 1477 | −0.049 | −0.088 to −0.010 | 0.038 | −0.080 / −0.020 |
| B8c | | −0.007 | −0.075 to 0.060 | 0.87 | |
| M12a | 70 vs 259 days | **+0.164** | 0.057 to 0.270 | **0.013** | +0.181 / +0.156 |
| M12b | 468 days | +0.074 | −0.024 to 0.172 | 0.21 | |

**Holm (7 tests, α = 0.10):** M12a (p 0.013 ≤ 0.0143) and B8a (p 0.016 ≤ 0.0167) pass. B8b (0.038 > 0.020) and the rest stop.

Descriptive (2024–25):
- Measured-move hit rate 44%. Reversal excess at 0.75× +0.060, 1.0× +0.007, 1.25× −0.031.
- Push excess: two −0.002, three −0.051, four or more +0.028. Third push: up −0.071, down −0.019.
- NY continuation to the close was 51% overall (up days 57%, down days 44%: the bull drift). By checklist score: 0–3 48%, 4–5 51%, 6–9 64%. By move-size third: 46% / 53% / 55%.
- London M12a −0.064.

## Validation verdicts (committed before the holdout)
| Test | Verdict | Why |
|---|---|---|
| M08a | **Not supported** | Wrong sign in both splits; not significant |
| M08b | **Not supported** | Sign flips (+0.078 → −0.007) |
| B8a | **Book's claim not supported.** The *opposite* (a third push is followed by continuation slightly more often than chance) goes to the holdout as an "against the book" check | Discovery −0.004 (inside the ±0.02 no-evidence band), validation −0.051, Holm-significant |
| B8b | **Not supported** | Wrong sign in validation; not Holm-significant |
| B8c | **Not supported** | About 0 in both |
| M12a | **Not supported** | Holm-significant in validation (+0.164) but the opposite sign in discovery (−0.101), so it fails the same-sign rule. Recorded as unstable: it depends on the year |
| M12b | **Not supported** | Sign flips |

Holdout (2019, 2021, 2022, 2023): B8a only, with the reversed direction stated in advance: **expect excess < 0**. M12a is also run as information only, because its validation result was strong, but its verdict can't change.

## Holdout: 2019, 2021, 2022, 2023 (15m replay loads; never used for any Batch 7 question)
| Test | Expected (stated before) | n | Pooled | 90% CI | p | 2019 / 2021 / 2022 / 2023 |
|---|---|---|---|---|---|---|
| B8a (third push → counter-trend break) | < 0 (against the book) | 1,114 | −0.009 | −0.033 to 0.016 | 0.58 | −0.032 / +0.009 / −0.031 / +0.022 |
| M12a (information only) | | 4 years of days | −0.003 | −0.078 to 0.071 | 0.95 | +0.120 / −0.092 / +0.134 / −0.119 |

Also for information (holdout pooled):
- B8b −0.015. Push excess: two +0.007, three −0.009, four or more +0.019.
- M08a +0.006, M08b +0.001.
- NY first-2-hour continuation to the close: 49%.

## Final verdicts
| Test | Verdict |
|---|---|
| M08a measured move reached more often than chance | **Not supported.** −0.043 / −0.018 / +0.006 |
| M08b the measured move is a turning point | **Not supported.** +0.078 / −0.007 / +0.001 |
| B8a a third push leads to reversal | **Not supported.** The opposite technically keeps its sign in all three splits (−0.004 / −0.051 / −0.009). But the discovery and holdout values sit inside the pre-stated ±0.02 no-evidence band and next to the random-walk lean (−0.007). Two of the four holdout years are positive. **Read as no effect either way.** |
| B8b third push beats second push | **Not supported** |
| B8c shrinking stairs | **Not supported** |
| M12a strength checklist | **Not supported: unstable.** The year-by-year sign swings between about +0.18 and −0.12, pooling to about 0. A strong-looking year (2024–25) is not a reason to trust it. |
| M12b checklist beats plain momentum | **Not supported** |

## What this means for trading (interpretation)
- **Measured-move targets:** on gold 15m, a measured-move target is no more likely to be reached than any other point at the same distance, and price doesn't turn there more than at nearby levels. Use it, if at all, only as a rough "how far could this go" guide, not as a magnet or a reversal level.
- **Three pushes / wedges:** counting pushes adds no information about whether the trend breaks. A third push is not a reversal signal by itself (the book itself says it needs confluence, and we found no edge even before adding any).
- **Strength checklist:** its link with the rest of the New York day depends on the year. In 2026, the first two hours of New York were more often *reversed* by the close (42% continuation). That fits the Batch 4c finding that daily extremes cluster in the NY session, so a strong NY open often prints the day's extreme rather than starting a run.
- **Consistency with earlier batches:** this is batch 7 of 7 with no tradeable directional price-action rule after nulls.

## Limitations
- Event counts for M08b at the 1.0× level are small (36 / 92 per split), so it has low power.
- The M12 features were chosen once, from the book's list. A different subset could do better in-sample, but would be overfitting.
- The holdout years 2019 and 2021–23 are lower-price, lower-volatility regimes than 2024–26.
