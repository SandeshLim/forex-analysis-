# Batch 8 report: climaxes, channel start, final flags, small pullbacks, last-hour drift, breakout pullbacks

Protocol: `batch8_late_protocol.md`. Amendment A1 fixed a look-ahead bug in M17 that the random-walk check exposed (+0.26 on noise). Code: `batch8_late_code.js`.
Instrument OANDA:XAUUSD, 15m. Probability tests; no trades. Excess = hit rate − the random-walk rate from the same point. M20 is in ATR units.

## Discovery (2026) and validation (2024–25)
| Test | Book expects | Discovery (n) | Validation (n) | Val. 90% CI | Val. p | 2024 / 2025 |
|---|---|---|---|---|---|---|
| M04a: correction after the 3rd+ climax minus after the 1st | > 0 | −0.013 (118 vs 281) | +0.055 (252 3rd+) | −0.008 to 0.118 | 0.15 | +0.031 / +0.082 |
| M04b: correction after a 30+-bar leg minus a <10-bar leg | > 0 | −0.028 (370 vs 61) | +0.018 | −0.046 to 0.083 | 0.63 | +0.015 / +0.022 |
| M07: a broken channel returns to its start | > 0 | +0.025 (122) | +0.024 (232) | −0.032 to 0.077 | 0.49 | +0.005 / +0.038 |
| M10a: final-flag breakout after a 10+-bar trend fails | > 0 | +0.025 (261) | −0.024 (506) | −0.062 to 0.014 | 0.32 | −0.010 / −0.036 |
| M10b: M10a minus breakouts with no trend | > 0 | −0.015 | −0.032 | −0.082 to 0.019 | 0.30 | −0.032 / −0.031 |
| M17: trend resumes after a 1.5× pullback on small-pullback mornings | > 0 | −0.056 (9) | −0.111 (36) | −0.250 to 0.028 | 0.23 | −0.132 / −0.088 |
| M20: last-hour drift with the daily trend (ATR) | > 0 | −0.126 (208 days) | +0.066 (428 days) | −0.008 to 0.141 | 0.13 | +0.130 / +0.001 |
| Z7: breakout pullback to a broken 1H swing level resumes | > 0 | −0.030 (488) | −0.022 (992) | −0.052 to 0.009 | 0.24 | −0.048 / +0.008 |

**Holm (8 tests, α = 0.10):** the smallest validation p is 0.13, against a first threshold of 0.0125. **Nothing passes.**

Descriptive:
- **M07:** a broken channel reached its start before an equal move the other way 52–53% of the time. It got there within 2 trading days 47% (2026) and 49% (2024–25) of the time.
- **M04:** corrections after any climax bar, excess −0.041 (2026) and −0.001 (2024–25). By climax number in 2024–25: 1st −0.009, 2nd −0.021, 3rd+ +0.046.
- **M20:** the last hour moved with the daily trend on 43% of days in 2026 (mean −1.26 points) and 52% in 2024–25 (+0.33 points). Even the better period is about half the 0.6-point round-trip cost.
- **M17:** small-pullback mornings are rare on gold, at about 9–18 qualifying sessions a year, so this test has very little power.

## Validation verdicts (committed before the holdout)
| Test | Verdict |
|---|---|
| M04a | **Not supported** (sign flips; not significant) |
| M04b | **Not supported** (sign flips) |
| M07 | **Not supported.** Same sign both times (+0.025, +0.024) but small and not significant |
| M10a | **Not supported** (sign flips) |
| M10b | **Not supported** (wrong sign twice) |
| M17 | **Not supported** (wrong sign twice; too few events) |
| M20 | **Not supported** (sign flips; below costs either way) |
| Z7 | **Not supported** (wrong sign twice) |

Because nothing passed, the holdout can't change any verdict. It is run for information only, mainly to see whether M07's small positive lean persists.

## Holdout, information only: 2019, 2021, 2022, 2023 pooled
| Test | Pooled | 90% CI | p | 2019 / 2021 / 2022 / 2023 |
|---|---|---|---|---|
| M04a | +0.012 | −0.026 to 0.052 | 0.62 | −0.002 / +0.064 / −0.001 / −0.004 |
| M04b | −0.005 | −0.052 to 0.041 | 0.87 | −0.030 / +0.033 / −0.003 / −0.029 |
| M07 | −0.013 (489) | −0.048 to 0.023 | 0.55 | 0.000 / −0.024 / +0.019 / −0.050 |
| M10a | +0.027 | 0.002 to 0.053 | 0.07 | +0.055 / +0.043 / +0.040 / −0.036 |
| M10b | +0.032 | 0.000 to 0.065 | 0.10 | +0.063 / +0.056 / +0.043 / −0.040 |
| M17 | −0.029 (87) | −0.116 to 0.058 | 0.62 | −0.045 / −0.100 / +0.065 / −0.045 |
| M20 (ATR) | −0.046 | −0.090 to 0.001 | 0.10 | −0.019 / −0.136 / −0.037 / +0.008 |
| Z7 | −0.017 | −0.039 to 0.005 | 0.20 | −0.051 / −0.017 / +0.005 / 0.000 |

Notes on the holdout:
- M07's small positive lean in 2024–26 disappears (−0.013). 45% of broken channels reached their start within 2 days.
- M10a, the final flag, is positive in 2019–22 but negative in 2023–25. It is a regime-dependent effect, not a rule.
- M20 averages −0.06 points: no last-hour drift worth anything.

## Final verdicts: all **not supported**
| Test | Book claim | Discovery / validation / holdout |
|---|---|---|
| M04a | A 3rd consecutive climax brings a bigger correction | −0.013 / +0.055 / +0.012 |
| M04b | Exhaustion after 30+ trend bars | −0.028 / +0.018 / −0.005 |
| M07 | A broken channel returns to its start | +0.025 / +0.024 / −0.013 |
| M10a | Final-flag breakouts fail | +0.025 / −0.024 / +0.027 |
| M10b | Final flags fail more than ordinary tight-range breakouts | −0.015 / −0.032 / +0.032 |
| M17 | After a 1.5× pullback, a small-pullback trend resumes | −0.056 / −0.111 / −0.029 |
| M20 | Last-hour drift with the daily trend | −0.126 / +0.066 / −0.046 ATR |
| Z7 | Broken 1H swing levels hold on the pullback | −0.030 / −0.022 / −0.017 |

## What this means (interpretation)
- **Climaxes:** counting the 1st, 2nd and 3rd climax, or the length of the leg, tells you nothing about the size of the correction on gold 15m.
- **Channel start:** a broken channel goes back to its start about as often as it goes the same distance the other way. "Target the start of the channel" is a reasonable place for a target, but not a better-than-chance one.
- **Final flags:** sometimes they fail and sometimes they don't, depending on the year. That isn't a rule you can trade.
- **Breakout pullbacks (Z7):** on gold, a broken 1H swing level was slightly *less* likely than chance to hold on the retest, in all three splits (not significant). This agrees with Batch 2 (Z8): retests of broken structure are not a reliable entry by themselves.
- **Last hour (M20):** no drift. The daily close is not a time to position with the trend.
