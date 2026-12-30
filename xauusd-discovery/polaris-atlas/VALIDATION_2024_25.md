# Polaris Atlas — Validation (2024–2025) against the pre-registration

**Run on 30 Dec 2026, about 22:15 UK.** The code and rules were frozen in `PREREGISTRATION_2024_25.md` at 11:25. The run was delayed from 18:45 because the browser was disconnected.

**Data:**
- OANDA:XAUUSD **1m** bars from 35 Bar Replay loads: **709,728 bars**, 28 Dec 2023 – 1 Jan 2026.
- Gaps over 55 h: Christmas/New Year 2023, Good Friday 2024 and Good Friday 2025 only.
- **495 complete trading days**, 30 Jan 2024 – 31 Dec 2025 (January 2024 is used to warm up the ADR).
- Chart restored afterwards: replay off, 1m, autoscale off.

## Pre-registered hypotheses (Holm correction, family-wise α 0.05)
| | Discovery 2022–23 | **Validation 2024–25** | Comparison | p | Holm-adjusted | Result |
|---|---|---|---|---|---|---|
| **H1:** sweep → CHoCH → LH → BOS gives reversal-first more often than dummy levels | 55% vs 48% (n 97) | **53% vs 48%** (n 106) | dummy levels, 200 draws | 0.29 (one-sided) | 0.87 | **Fail** |
| **H2:** that trade has average R > 0 after 0.8-point costs | −0.06R (123 trades) | **−0.16R** (135 trades; 90% CI −0.32 to 0.00) | 0R; dummy levels −0.12R | 0.95 (one-sided) | 1.00 | **Fail** |
| **H3 (control):** NY accepting beyond a London extreme for 15 min reverses more than dummy levels | 57% vs 49% | **50% vs 50%** (n 130) | dummy levels | 0.98 (two-sided) | 0.98 | Fail, as expected |

**By year:**
| | 2024 | 2025 |
|---|---|---|
| H1 reversal-first | 51% (49) | 54% (57) |
| H2 average R | −0.02R (66 trades) | −0.29R (69 trades) |

## Repeat checks (descriptive; repeat if within 5 points or 10% of the ratio)
| Measure | 2022–23 | 2024–25 | Repeats? |
|---|---|---|---|
| London takes ASH only / ASL only / both / stays inside | 40 / 38 / 12 / 11% | 45 / 31 / 5 / 19% | Partly. ASH-only yes; the others shifted (an up-trending period with a relatively larger Asia range) |
| Asia closes Q4 → London takes ASH only | 65% | 73% | No (+8) |
| Asia closes Q1 → London takes ASL only | 64% | 62% | Yes |
| Median NY ÷ London range | 1.80 | 1.73 | Yes |
| Median London ÷ Asia range | 1.04 | 0.80 | No (Asia was 40% of ADR, up from 30%) |
| First touch of any level: reversal first | about 50% | 49% (n 1,251) | Yes |

## Verdict (decision fixed in advance: "H1 and H2 both fail")
- **The Atlas reports no predictive session or level edge for OANDA:XAUUSD** under the FE9 Polaris sessions, across 2022–25.
- The one lead carried forward, the full CHoCH → LH → BOS confirmation, kept a small, non-significant lean over dummy levels (53% vs 48%), but lost money in both years.
- **The geometry is broadly stable:** NY out-ranges London, the nearer Asian extreme gets taken, and touches are coin flips. The exact percentages move with the regime, though. 2024–25 had a larger Asia range, more "London stays inside" days and more ASH-only days.
- **2026 holdout:** by the fixed decision, it can now only confirm "no edge". It will be run with the same frozen code when the user asks.
