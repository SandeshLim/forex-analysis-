# Validation protocol: Asia-range acceptance (pre-registered 30 Dec 2026, 09:45 UK, before any non-2026 data)

Definitions and the null are exactly as in `asia_levels_study_2026-12-30.md` (200 sign-flip copies; Holm over the 3 primary tests at α = 0.10).

**Accepted day** = London (08:00–11:59 UK) traded beyond exactly one Asia extreme (00:00–06:59) and its 11:45 bar closed beyond it.

| Test | Claim | Statistic and sign |
|---|---|---|
| **V1** | After acceptance, the rest of the day (12:00–21:59) rarely takes the other Asia extreme | Real share − random share **< 0** |
| **V2** | After acceptance, the day rarely closes back on the other side of AM | Real − random **< 0** |
| **V3** | After a *rejected* sweep, NY's reversal rate is no different from random | Two-sided; a pass would *contradict* the 2026 reading |

**Data:**
- **Validation:** 2024 and 2025 (15m Bar Replay loads).
- **Holdout:** 2019, 2021, 2022 and 2023, run only after the validation result is committed.

**Supported** = V1 and V2 negative and Holm-significant in validation, and negative in the holdout. Results are reported for AH and AL separately, because 2024–25 were up years and 2026 a down year.
