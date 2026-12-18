# Phase 8 protocol: combining the pieces

**Status: pre-registered, 18 Dec 2026 11:50 UK. Frozen on commit.** No combined result has been computed.

**Why:** the user asked on 18 Dec to combine the pieces and see the result. No single piece survived testing on its own, so the risk is data-mining: trying many combinations until one looks good. To limit that, **only the combinations below are tested, in this fixed order, and each condition is one that pointed the right way in earlier out-of-sample data.** No other combination will be reported as a result.

## Base signal (unchanged from Batch 1)
Primary, trend-aligned zone (G1) + sweep beyond the far edge + 15m close back inside.
- **Entry:** E2, at the reclaim close.
- **Stop:** S1, beyond the sweep extreme ± 0.5% ADR, with risk ≤ 0.25 ADR.
- **Exit:** X1, 2R target, stop, or the time exit.
- **Costs:** 0.6 points round trip (London/NY), 0.8 (Asia).
- **Code:** `batch1_zone_entry_code.js`, unchanged.

## Conditions added (each one is chosen because of earlier evidence)
| Code | Condition | Earlier evidence |
|---|---|---|
| **MS** | Stop S4: a fixed 0.15 × ADR from entry, instead of the sweep extreme | Better in all three Batch 1 splits (+0.04 / +0.15 / +0.08 R), not significant |
| **NY** | New York session only (13:00–17:00 UK) | The user's session; the best session in Batch 1 discovery (+0.13 R). **This one is weaker evidence:** it was seen in discovery only |
| **WK** | Not against last week's close position. Skip buys when last week closed in its bottom quarter, and skip sells when it closed in its top quarter | PWH/PWL study: top-quarter closes took PWH next week 88% of the time, bottom-quarter closes took PWL 80–85% |

**Combinations, nested in this order:**
- **C0** = base.
- **C1** = MS.
- **C2** = MS + NY.
- **C3** = MS + WK.
- **C4** = MS + NY + WK (the full combination).

**Last week** = the 5 trading days (17:00 New York boundaries) before the signal's week. Close position = (close − low) / (high − low). Top quarter ≥ 0.75; bottom quarter ≤ 0.25.

## Primary questions (Holm over 2, α = 0.10)
- **P1:** C4's expectancy after costs is > 0.
- **P2:** C4 − C0 > 0 (the combination improves on the base). Difference of mean R, day-block bootstrap.

All of C1–C3 are reported as the steps in between, not as separate claims.

## Data and splits
Zones need 4H, 1H and 15m bars:
- **4H:** the live chart's 4H history (from 2014).
- **15m:** the full-year 15m replay loads already in memory.
- **1H:** built from those 15m bars (4 × 15m, aligned to the hour).
- No 1m bars, so only the E2 entry is possible (the live rule's 1m step was not supported in Batch 1 anyway).

| Split | Data | Note |
|---|---|---|
| **Discovery** | 2026 live (the stored Batch 1 discovery run, 4 Feb – 16 Dec 2026) | Already seen |
| **Validation** | Full years 2024 and 2025, **excluding** days inside the Batch 1 validation windows (12 Feb – 7 Mar 2024, 5 Aug – 28 Aug 2024) | New for this question |
| **Holdout** | Full years 2019, 2021, 2022 and 2023, **excluding** days inside the Batch 1 windows (2019: 1–26 Apr, 10–28 Jun; 2021: 9–27 Aug; 2023: 3–26 Apr, 3–26 Jul, 30 Oct–22 Nov, 11 Dec–31 Dec) | Opened once, after the validation verdict is committed |

**Decision:**
- **Supported** = P1 and P2 both positive in discovery, Holm-significant in validation, and positive in the holdout.
- **Promising** = positive in all three splits but not significant. That justifies forward-testing only.
- Anything else = **not supported**.

## Costs in older years
- Fixed point costs are much larger relative to risk at 2019–2023 prices (about 1,300–2,000 vs about 4,300 now). That is a real difference, because spreads in points did not shrink in proportion.
- **The primary result uses the fixed point costs.**
- As a secondary result, R is also shown with costs scaled to the same share of ADR as in 2026 (cost × ADR / 2026 median ADR).

## Known limits
- The whole-year runs produce many more signals than Batch 1's 3.5-week windows. That's good for power, but the 2024–25 years were a strong uptrend, and trend-aligned buys benefit from it.
- The user's live rule includes a 1m step that can't be simulated here.
