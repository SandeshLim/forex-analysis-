# Asia-range acceptance: validation verdict (2024–2025)

**Run 30 Dec 2026, about 21:40 UK** (moved from 17:30 because the browser was disconnected), with the protocol and code fixed this morning (`asia_levels_validation_protocol.md`, `asia_validation_code.js`; the code passed a random-walk check before use).

**Data:**
- OANDA:XAUUSD 15m from 9 Bar Replay loads, 47,383 bars, 1 Jan 2024 – 31 Dec 2025.
- The only gaps over 55 h are market holidays.
- **One-sided days** (London took exactly one Asia extreme): 351. Of these, 209 were accepted (the 11:45 close beyond the extreme) and 142 rejected.

## Primary tests (200 sign-flip copies; Holm over 3 tests at α 0.10)
| Test | 2026 discovery | **2024–25** | Random | p | Holm-adjusted | Result |
|---|---|---|---|---|---|---|
| **V1:** after acceptance, the rest of the day takes the other Asia extreme | 9% (random 18%) | **25%** (n 209) | 26% | 0.38 (one-sided) | 0.76 | **Fail** |
| **V2:** after acceptance, the day closes back past AM | 9% (random 19%) | **18%** | 22% | 0.085 (one-sided) | 0.26 | **Fail** |
| **V3:** after a rejected sweep, NY reverses | 47% (49%) | **49%** (n 142) | 50% | 0.90 (two-sided) | 0.90 | No difference, as expected |

## By side
| | V1 other side taken | V2 back past AM | NY reverses |
|---|---|---|---|
| AH accepted (126) | 24% (random 26%) | 17% (22%) | 48% (50%) |
| AL accepted (83) | 27% (25%) | 18% (22%) | 52% (50%) |
| AH rejected (80) | — | — | 46% (50%) |
| AL rejected (62) | — | — | 53% (50%) |

## Verdict
**Not supported.**
- **The main 2026 finding is gone in 2024–25.** After London accepts beyond an Asia extreme, the other extreme is taken later in the day at the random rate (25% against 26%).
- **V2 points the same way but is too weak.** The day closed back past AM a little less often than random (18% against 22%), not significant after correction.
- **Both sides lose it.** The strong 2026 AL result (other side taken 6%) does not repeat (27% in 2024–25).
- **The 2026 effect was most likely that year's strong one-way trend,** not a rule about Asia levels. This matches the Polaris Atlas discovery result on 2022–23 (29% against 32% for random paths).

The holdout (2019, 2021, 2022, 2023) runs next, as the protocol requires. It can't revive the claim, but it's reported for completeness.

## Holdout (2019, 2021, 2022, 2023), run after the verdict above was committed
**Data:** 15m bars. 2019 and 2021 come from Bar Replay; 2022–23 are 15m candles built from the Atlas 1m replay data (same OANDA feed).

| Test | Holdout | Random | p |
|---|---|---|---|
| V1: other extreme taken after acceptance | 30% (n 426) | 32% | 0.24 (one-sided) |
| V2: back past AM after acceptance | 23% | 25% | 0.24 (one-sided) |
| V3: NY reverses after a rejected sweep | 54% (n 305) | 50% | 0.21 (two-sided) |
| V1, AH / AL separately | 33% / 27% | 32% / 32% | AL one-sided p 0.06 |

**Holdout reading:**
- The direction is the same as 2026 (slightly below random), but the size is about 2 points, not about 9.
- Six years of data put the real effect, if there is one, at a few percentage points. That's too small to trade.

**Final status: rejected as a trading rule.** The 2026 pattern was mainly that year's trend.
