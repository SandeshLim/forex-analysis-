# Batch 4 report: session structure (M14, M15, M16)

**Protocol:** `batch4_sessions_protocol.md` (amendment A1). **Code:** `batch4_sessions_code.js`.
**Status:** discovery done (18 Dec 2026, about 09:55 UK). Validation (2024, 2025 replay) and the holdout (2019, 2021 replay) are pending.

## Part 1: Discovery (live 15m, 3 Feb – 16 Dec 2026; already-seen data)
- 639 sessions (213 each of Asia, London and NY) with complete bars and a full 14-session history.
- **The OR-ratio tercile cut points**, frozen for validation and holdout: **0.303** and **0.479** × sADR.

| # | Test | Result | p |
|---|---|---|---|
| 1 | **M15 Asia:** session high or low within the first hour | **39.4%** vs shuffle null 49.0%, excess **−0.096** (CI −0.146 to −0.045) | 0.002 |
| 2 | **M15 London** | **71.8%** vs 62.8%, excess **+0.090** (+0.041 to +0.139) | 0.003 |
| 3 | M15 NY | 65.7% vs 62.2%, +0.036 (−0.017 to +0.088) | 0.26 |
| 4 | M14a: ρ(OR ratio, rest-range excess) | −0.039 (−0.111 to +0.034) | 0.39 |
| 5 | M14b: trend-session excess, small-OR tercile − large | +0.010 (−0.031 to +0.052) | 0.70 |
| 6 | M16: strong London + lull → NY continues | **n = 2** (untestable as specified) | — |

**Secondary:**
- **M15 within the first 30 minutes (2 bars):**

  | Session | Real | Shuffle null | Excess |
  |---|---|---|---|
  | Asia | 26.3% | 34.3% | −0.080 (p 0.004) |
  | London | 52.6% | 42.7% | +0.099 (p 0.004) |
  | NY | 42.7% | 42.0% | +0.007 |

- **M14:**
  - The raw ρ(OR, rest range) was −0.217. That's almost exactly the mechanical value a random walk gives (−0.20 to −0.28), so **the "small opening range → bigger rest of session" pattern is mechanical**, not a market effect. Per-session ρ (excess): Asia +0.05, London −0.09, NY −0.12.
  - **By OR tercile** (trend-session rate real / null; rest-range excess):

    | Tercile | Trend sessions, real | Null | Rest-range excess |
    |---|---|---|---|
    | Small OR | 16.0% | 16.8% | +0.024 |
    | Middle | 12.2% | 16.9% | +0.009 |
    | Large | 33.3% | 35.2% | +0.013 |

- **M16:**
  - A London move of ≥ 0.5 ADR that closes in the outer quarter of the London range happened on only 3 days in 2026, and only 3 days had the required quiet lull. **The protocol's M16 definition is too strict to test.**
  - On all 205 days, NY broke the 12:00–13:30 range in the London direction 50.5% of the time vs the martingale 50.1% (excess +0.003, p 0.86). **London's direction gives no information about NY's first break.**

**Reading (discovery only; validation decides):**
- **London sets its high or low early more often than chance**: about 72% within the first hour, vs 63% for shuffled bars, and 53% vs 43% within the first 30 minutes. This fits the book's "an extreme usually forms in the first hour" claim, for London only.
- **Asia does the opposite**: its extremes come *later* than chance (39% vs 49% in the first hour). Asia's high or low is more often set toward the end of the session, i.e. near the London open.
- **NY shows no early-extreme effect.**
- **Opening-range size tells you nothing** about the rest of the session beyond the mechanical effect.

## Part 2: Validation: pending (needs Bar Replay 15m loads for 2024 and 2025)
## Part 3: Holdout: pending (2019 and 2021)
