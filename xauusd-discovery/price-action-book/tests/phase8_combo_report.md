# Phase 8 report: combining the pieces

Protocol: `phase8_combo_protocol.md` (pre-registered before any combined result). The base signal and its R values come from the unchanged Batch 1 code, run in memory on whole years of 15m data. 4H comes from the live history and 1H is built from the 15m bars. The chart was not touched.

**Combinations:**
- **C0** base (sweep + 15m reclaim at a trend-aligned primary zone; sweep stop; 2R).
- **C1** + a fixed 0.15-ADR stop (MS).
- **C2** + NY only.
- **C3** + not against last week's close position (WK).
- **C4** = MS + NY + WK.

R per trade after fixed costs (0.6 points; Asia 0.8). Day-block bootstrap.

## Discovery: 2026 (the Batch 1 discovery signals; C0 reproduces Batch 1 exactly)
| | n | Expectancy (R) | 90% CI | p |
|---|---|---|---|---|
| C0 base | 472 | +0.033 | −0.067 to 0.133 | 0.59 |
| C1 + min stop | 472 | +0.076 | −0.044 to 0.200 | 0.31 |
| C2 + min stop + NY | 170 | +0.116 | −0.060 to 0.299 | 0.28 |
| C3 + min stop + weekly prior | 373 | −0.004 | −0.129 to 0.123 | 0.96 |
| **C4 all three** | 137 | **+0.039** | −0.144 to 0.230 | 0.75 |
| **C4 − C0** | | **+0.006** | −0.176 to 0.202 | 0.94 |

## Validation: 2024 and 2025 (whole years, Batch 1 validation windows excluded)
- 901 base signals were generated, with no errors.
- 819 remain after the window exclusion and requiring both stop variants.
- Median ADR was 41.5 points (2026: 104.3).

| | n | Expectancy (R) | 90% CI | p | 2024 / 2025 |
|---|---|---|---|---|---|
| C0 base | 819 | **−0.198** | −0.266 to −0.131 | <0.001 | −0.213 / −0.186 |
| C1 + min stop | 819 | −0.003 | −0.083 to 0.076 | 0.96 | |
| C2 + min stop + NY | 321 | +0.065 | −0.054 to 0.190 | 0.37 | |
| C3 + min stop + weekly prior | 682 | −0.005 | −0.093 to 0.083 | 0.91 | |
| **C4 all three** | 276 | **+0.060** | −0.070 to 0.195 | 0.45 | −0.023 / +0.138 |
| **C4 − C0** | | **+0.258** | 0.142 to 0.380 | **0.0002** | |

**Secondary, with costs scaled to 2026's share of ADR:** C0 −0.098, C1 +0.054, C4 +0.115 (90% CI −0.019 to 0.257, p 0.16). Applied to 2026 the scaling changes almost nothing (C0 +0.029 vs +0.033), so the formula checks out.

**Holm (2 tests, α = 0.10):**
- **P2 (C4 − C0) passes** (p 0.0002 ≤ 0.05).
- **P1 (C4 > 0) does not** (p 0.45).

## Validation verdicts (committed before the holdout)
- **P2, the combination improves on the base: goes to the holdout.**
  - Positive in discovery, but only +0.006, so it was carried by the validation years.
  - Almost all of the gain comes from **the minimum stop** (C1 − C0: +0.04 in 2026, +0.20 in 2024–25). Part of that is cost dilution: a wider stop makes the fixed spread a smaller share of the risk.
  - NY adds about +0.04 to +0.07. **The weekly prior adds nothing or hurts** (C3 is below C1 in both splits).
- **P1, the combination is profitable: not supported.** +0.039 / +0.060, not significant. Its holdout result is still reported.
