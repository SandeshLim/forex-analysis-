# Phase 9 report: forecasting the size of the NY session at 13:00

Protocol: `phase9_range_protocol.md`. Amendment A1 fixed a shared-ADR bias found on random walks: the original ratio version "beat" the benchmark on pure noise. Code: `phase9_range_code.js`.
Data: OANDA:XAUUSD live 1H, 2 Jan 2023 – 18 Dec 2026 (23,477 bars), loaded from the chart and then restored (5m, autoscale off). The NY range = the 13:00–16:59 UK high − low.

- **F1** = a 10-predictor regression fitted on 2026, then frozen.
- **B1** = the mean of the last 20 NY ranges (in logs).

## Discovery: 2026 (in-sample fit, so optimistic), 228 days
| | Estimate | 90% CI | p |
|---|---|---|---|
| P1: Spearman F1 − Spearman B1 | **+0.170** (0.475 vs 0.305) | 0.094 to 0.246 | <0.001 |
| P2: mean squared error F1 − B1 | **−0.034** | −0.050 to −0.018 | <0.001 |

**Fitted coefficients** (on ln NY range): constant 0.687; ln Asia +0.103; ln London +0.150; ln yesterday +0.149; ln yesterday NY +0.025; ln ADR14 +0.306; distance to last week's high/low +0.039; Tue +0.118, Wed +0.182, Thu +0.137, Fri +0.257 (against Monday).

In plain words, a bigger NY session followed:
- bigger Asia and London sessions that morning;
- a bigger day yesterday;
- a higher ADR;
- later weekdays, with **Friday the biggest** and Monday the smallest.

## Validation: 2024–2025 (F1 frozen), 517 days
| | Estimate | 90% CI | p | 2024 / 2025 |
|---|---|---|---|---|
| P1: Spearman F1 − Spearman B1 | **+0.081** (0.575 vs 0.494) | 0.043 to 0.120 | **0.0006** | +0.165 / +0.071 |
| P2: mean squared error F1 − B1 | −0.010 (0.193 vs 0.203) | −0.027 to 0.006 | 0.30 | −0.005 / −0.015 |

**Holm (2 tests, α = 0.10):** P1 passes (0.0006 ≤ 0.05). P2 doesn't (0.30).

**Why P2 fails:** calibration. F1 over-forecast 2024–25 NY ranges by 0.122 in logs (about 13% too big on average). The 2026 fit carries 2026's relationship between NY and ADR into other years. It still *ranks* days well; it gets the *level* wrong.

**Descriptive (2024–25), split into thirds by F1's forecast relative to the recent normal (F1 − B1):**

| Third | Days | Actual NY range ÷ recent normal | NY range ÷ ADR | NY ≥ 0.3 ADR | NY < 0.2 ADR |
|---|---|---|---|---|---|
| "Quieter than normal" | 172 | 0.98× | 0.61 | 92% | 2.3% |
| Middle | 172 | 1.12× | 0.64 | 93% | 0% |
| "Bigger than normal" | 173 | **1.33×** | 0.70 | 97% | 0.6% |

## Validation verdict (committed before the holdout)
- **P1, ranking: passes.** It goes to the holdout.
- **P2, accuracy of the level: fails.**
- **Under the protocol (both required): not supported as a full forecast.**
- The use test on the zone setup was conditional on both passing, so it isn't run as a confirmatory test.

The descriptive table already suggests it would matter little. Even on "quieter" days NY covered at least 0.3 ADR 92% of the time, which is the distance a 2R target needs with the Phase 8 stop. So range is rarely what stops a 2R target being hit; direction is.
