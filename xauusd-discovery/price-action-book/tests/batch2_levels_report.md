# Batch 2 report: levels and ranges (M09, Z6, Z8, M21)

**Protocol:** `batch2_levels_protocol.md` (amendment A1). **Code:** `batch2_levels_code.js`.
**Run:** 18 Dec 2026, 08:30–08:45 UK, on live-chart data. The 1H and 4H bars were loaded 17 Dec. The daily bars were loaded 18 Dec; the chart was briefly switched and then restored to the user's 5m, autoscale off.
**Status:** discovery and validation done; verdicts below. **The holdout was not opened**, because no question passed validation, so there's nothing to confirm. The 2019–22 replay holdout stays untouched for future use.

## Method reminder
- **Each question compares how often a target is reached first with what a driftless random walk would give from the same price** (the "martingale null", p0).
- **Excess = observed hit rate − p0.** A real effect shows up as an excess clearly different from 0.
- Before any real data was used, the code was checked on synthetic random walks, and three biases were fixed (amendment A1).

## Results: the 8 primary tests
| # | Test | Discovery (2023 – mid 2024) | Validation (mid 2024 – Dec 2026) | Verdict |
|---|---|---|---|---|
| 1 | **M09a** Failed break of the previous day's high/low → reaches the day **midpoint** first | n 225, hit 30.2% vs p0 29.4%, excess **+0.008** (CI −0.035 to +0.054) | n 372, hit 31.6% vs 31.9%, **−0.003** (−0.039 to +0.033) | **Not supported** |
| 2 | M09a → reaches the **opposite** boundary first | n 230, 17.4% vs 17.6%, −0.002 | n 376, 18.9% vs 18.5%, +0.004 | **Not supported** |
| 3 | **M09b** Failed break of the **Asia range** (08–17 UK) → midpoint first | n 207, 56.3% vs 52.8%, +0.035 (−0.015 to +0.084) | n 385, 42.7% vs 45.6%, **−0.029** (−0.066 to +0.009) | **Not supported** (sign flips) |
| 4 | **M09c** Failed break of **last week's** high/low → midpoint first (daily data) | 2010–16: n 170, 51.2% vs 45.3%, **+0.059** (+0.003 to +0.116) | 2017–22: n 152, 48.4% vs 48.5%, **−0.001** (−0.062 to +0.058) | **Not supported** |
| 5 | **Z6** Clustered (equal) highs/lows break more often than single swing levels | 66.9% vs 61.7%, +0.052 (−0.015 to +0.119) | 61.4% vs 63.2%, **−0.019** (−0.072 to +0.035) | **Not supported** |
| 6 | **Z8** First retest after a 4H BOS bounces 0.3 ADR before failing 0.1 ADR, more than chance | n 158, 34.5% vs 33.8%, +0.007 | n 209, 35.9% vs 36.5%, −0.007 | **Not supported** |
| 7 | Z8: first retest better than later retests (excess difference) | +0.013 (−0.046 to +0.072) | −0.011 (−0.066 to +0.044) | **Not supported** |
| 8 | **M21** After a 1 × ADR move from the open, a 0.3 ADR retrace comes before a 0.3 ADR extension | n 88, 46.6% vs 47.1%, −0.005 | n 170, 55.0% vs 54.0%, +0.010 | **Not supported** |

None passed the Holm-corrected threshold in validation; the smallest p was 0.21. **All eight are indistinguishable from a random walk.**

## Exploratory (secondary) results
- **Trade versions** (expectancy in R after costs, minimum stop 0.10 ADR). All are negative or flat:

  | Trade version | Discovery | Validation |
  |---|---|---|
  | M09a to midpoint | −0.24 | −0.05 |
  | M09a 2R | −0.15 | −0.08 |
  | M09b to midpoint | −0.12 | −0.16 |
  | M09c to midpoint | +0.01 | −0.13 |
  | Z8 first retest | −0.16 | −0.03 |
  | Z8 all retests | −0.08 | −0.09 |
  | Z8 random trend entries | −0.11 | −0.05 |
  | M21 fade | −0.02 | −0.08 |

- **M21 at 0.75 and 1.25 ADR:** excess −0.03 / −0.03 in discovery and −0.02 / −0.05 in validation. There's no exhaustion point.
- **Z6 dose-response by touch count** (break rate):

  | Touches | Discovery | Validation |
  |---|---|---|
  | 1 | 61.7% | 63.2% |
  | 2 | 66.0% | 60.3% |
  | 3+ | 80% (n 10) | 73% (n 22) |

  With 3 or more touches the levels may break more often, but the sample is tiny and it isn't a pre-registered test.
- **By side** (M09a midpoint excess): buys +0.04 / −0.01; sells −0.02 / +0.01. There's no drift artefact.

## What this means
1. **Most levels break.** About 60–65% of 1H swing levels that get revisited break within 24 hours, whether or not they're "equal highs/lows". The "equal highs get run" idea isn't wrong, but it isn't special either: single levels break about as often.
2. **The PWH/PWL "61% reached the midpoint" figure is mostly geometry.** After a failed break, the midpoint is often closer than the break extreme, so a random walk would reach it first about as often. Here the observed rates matched the random-walk rate almost exactly. This applies to the weekly range (2010–22), the daily range and the Asia range.
3. **Retests of broken 4H structure behave like coin flips** with respect to a 0.3 ADR bounce versus a 0.1 ADR failure. The first retest is no better than later ones.
4. **There is no "ADR exhaustion".** After a 1 ADR move from the open, retrace and extension are equally likely.
5. Together with Batch 1, this is consistent: **on OANDA:XAUUSD at 1H and 15m, the level-based ideas tested so far (zones, failed breaks, retests, equal highs/lows, ADR targets) show no edge beyond what random price movement explains.**

## Changes to project files
- The protocol policy is unchanged: no live rule is adopted.
- `ZONE_METHOD.md` gets one line under its evidence note: "Batch 2 found no edge in failed range breaks, equal highs/lows, first retests after a 4H BOS, or 1 × ADR moves."
- The PWH/PWL study's "61% to mid" should be read alongside this geometry check. A note is added to `pwhl_phase2_report.md`.
