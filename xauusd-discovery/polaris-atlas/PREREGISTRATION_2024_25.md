# Polaris Atlas — Pre-registration for validation (2024–2025) and holdout (2026)

**Fixed on 30 Dec 2026, 11:25 UK, before any 2024–26 one-minute data was loaded for the Atlas.**
Discovery basis: `DISCOVERY_2022_23_part1.md`, `part2_levels.md` and `part3_structure_confluence_context.md`.
Code: `atlas_code.js` and `atlas_levels.js`, plus the structure and trade functions described in part 3. **The code is frozen:** no change to definitions, windows, swing length, stop, target or costs.

## Data
- OANDA:XAUUSD 1m from TradingView Bar Replay, **2 Jan 2024 – 31 Dec 2025** (validation).
- Same complete-day rule, Polaris New York-time sessions, ADR21, and gap check (reload any non-holiday gap over 55 h).
- The coverage achieved is reported whatever it is.

## Hypotheses (Holm correction across H1–H3, family-wise α = 0.05)
| | Hypothesis | Test | Passes if |
|---|---|---|---|
| **H1** | Sweep → CHoCH → lower high → BOS at Polaris levels (AS, LD, PD and PW pooled) gives reversal-first more often than at dummy levels | Real rate against the mean of 200 dummy draws; z using binomial se on the real n plus the dummy sd; one-sided | Holm-adjusted p < 0.05 |
| **H2** | The same rule as a trade (entry at the BOS close, stop 0.5% ADR beyond the sweep extreme, 2R target, 240-minute limit, 0.8-point cost) has average R > 0 | Day-block bootstrap of average R, 10,000 resamples; one-sided | Holm-adjusted p < 0.05 **and** average R > 0 |
| **H3 (control)** | NY accepting beyond LDH/LDL for 15 minutes gives reversal-first more often than dummy levels | Same as H1, two-sided | Expected to fail |

**Repeat checks** (descriptive only, no p-values; they "repeat" if within 5 percentage points or 10% of the ratio):
- London takes ASH only / ASL only / both / neither: 40 / 38 / 12 / 11%.
- Asia closes in its top quarter → London takes ASH only 65%; bottom quarter → ASL only 64%.
- Median NY ÷ London range 1.80; London ÷ Asia 1.04.
- First-touch reversal-first at any level about 50%.

## Decisions fixed in advance
- **H1 and H2 both fail:** the Atlas reports no predictive session or level edge, and 2026 is run as a confirmation of "no edge" only.
- **H1 passes and H2 fails:** described as "a real but untradeable tendency". 2026 holdout tests H1 alone.
- **H2 passes:** 2026 holdout tests H2 once with the same rules, and only a pass there allows the word "edge".
- **Splits:** by-year results (2024 against 2025) are reported, but don't change the verdict. No new hypotheses are added after seeing 2024–25 data; new ideas go into a separate future list.
