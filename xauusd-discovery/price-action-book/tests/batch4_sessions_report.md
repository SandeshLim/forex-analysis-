# Batch 4 report: session structure (M14, M15, M16)

**Protocol:** `batch4_sessions_protocol.md` (amendment A1). **Code:** `batch4_sessions_code.js`.
**Status:** discovery done; **validation done and verdicts committed before the holdout** (18 Dec 2026, about 10:00 UK); the holdout follows.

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

## Part 2: Validation (Bar Replay 15m: 31 Jan – 27 Dec 2024 and 2 Feb – 26 Dec 2025)
- **Loads:** 21,534 and 21,353 bars of 15m. Each load's first 30 days were skipped so the averages were complete.
- 1,272 sessions (424 each of Asia, London and NY).
- The chart was restored afterwards (5m, autoscale off, replay off, studies unchanged).

| # | Test | Validation result | p | Holm |
|---|---|---|---|---|
| 1 | **M15 Asia** (an extreme in the first hour) | **36.1%** vs null 49.5%, excess **−0.134** (−0.170 to −0.097) | <0.001 | **pass** |
| 2 | **M15 London** | **77.4%** vs null 64.4%, excess **+0.130** (+0.096 to +0.162) | <0.001 | **pass** |
| 3 | M15 NY | 64.9% vs 64.8%, +0.001 | 0.98 | – |
| 4 | M14a: ρ(OR ratio, rest-range excess) | −0.057 (−0.105 to −0.008) | 0.059 | – |
| 5 | M14b: small − large OR, trend excess | +0.017 (−0.015 to +0.048) | 0.39 | – |
| 6 | M16: strong London + lull | n = 7, excess −0.10 | 0.50 | – |

**Validation verdicts (before the holdout):**
- **M15 London and M15 Asia pass**: same sign as discovery, Holm-significant. London puts in its high or low in the first hour far more often than shuffled bars do (77% vs 64%). Asia does so far *less* often (36% vs 50%). In both years the effect is larger than in 2026.
- **M15 NY: no effect** (65% vs 65%).
- **M14a and M14b are not supported.** There's a slight negative ρ (smaller opening ranges are followed by somewhat more extra range than the shuffle predicts), but it isn't significant after correction, and M14b is flat.
- **M16 can't be tested** under its definition (7 events in two years).
- These are "supported" only if the holdout has the same sign.
## Part 3: Holdout (Bar Replay 15m: 31 Jan – 27 Dec 2019 and 31 Jan – 31 Dec 2021); opened once, after commit 1b8ebf0
| # | Test | Holdout result | p |
|---|---|---|---|
| 1 | **M15 Asia** | **38.5%** vs null 47.6%, excess **−0.092** (−0.129 to −0.054) | <0.001 |
| 2 | **M15 London** | **80.4%** vs null 64.1%, excess **+0.164** (+0.133 to +0.193) | <0.001 |
| 3 | M15 NY | 70.6% vs 64.8%, +0.058 (+0.023 to +0.095) | 0.006 |
| 4 | M14a | ρ −0.004 | 0.87 |
| 5 | M14b | +0.017 | 0.33 |
| 6 | M16 | n = 3 | — |

**Year by year (first-hour extreme: real / shuffle null):**

| Year | Asia | London | NY |
|---|---|---|---|
| 2019 | 43.7 / 47.0% | **83.6 / 63.4%** | 70.0 / 64.9% |
| 2021 | 33.3 / 48.2% | **77.3 / 64.7%** | 71.3 / 64.7% |
| 2024 | 34.3 / 49.5% | **74.2 / 65.6%** | 68.5 / 63.6% |
| 2025 | 37.9 / 49.5% | **80.6 / 63.2%** | 61.1 / 66.0% |
| 2026 | 39.4 / 49.0% | **71.8 / 62.8%** | 65.7 / 62.2% |

> **Revision (18 Dec 2026, Batch 4c):** the shuffle null used here moves big candles to random times. Re-tested with a **sign-flip null that keeps volatility timing** (`batch4c_timing_report.md`), the London and Asia effects disappear (London excess −0.001 in 2026, +0.036 in 2024–25, n.s.). The descriptions below stay true, but they are explained by *when gold's big candles occur*, not by directional structure. The verdict "SUPPORTED" below should be read as "true as a description; explained by volatility timing".

## Final verdicts
| Question | Verdict |
|---|---|
| **M15 London: the session high or low forms in the first hour (08:00–09:00) more often than chance** | **SUPPORTED.** The same sign in all five years, Holm-significant in validation, and confirmed in the holdout. Typical rate **72–84%**, vs 63–66% for the same candles in random order. **This is the first book claim confirmed on gold**, in the London session only. |
| **M15 Asia: the session's extreme forms in the first hour *less* often than chance** | **SUPPORTED (the opposite of the book's claim for this session).** 33–44% vs 47–50% in every year. Asia's high or low tends to come later. About half of Asia sessions set one extreme in the last hour (06:00–07:00). |
| M15 NY | **Not supported** (inconsistent: +0.04, 0.00, +0.06). |
| M14a / M14b: opening-range size predicts the rest of the session | **Not supported.** The apparent effect is mechanical. |
| M16: London trend → lull → NY resumption | **Untestable as defined** (3–7 qualifying days a year). London's direction didn't predict NY's first breakout of the lull range (50.5% vs 50.1% in 2026). |

**Exploratory description, all five years (not a tested edge):**
- **London keeps one side of its first-hour range** (doesn't break both sides) in **72–83% of sessions**.
- On up sessions, the first hour usually holds the low, and vice versa (65–74%). Part of that is mechanical: an early extreme is naturally the opposite of the net move.
- **What's still unknown is whether you can tell *which* side will hold, early enough to use it.** That becomes a new candidate protocol (London first-hour side-holding prediction, using Asia's range, the overnight trend and the first-30-minute direction).

**Practical reading for the user (who avoids trading London):**
- By around 09:00 UK, London has usually already printed one of its two extremes.
- A trade that relies on London making a fresh high *and* a fresh low later is unlikely.
- For Asia, expect the high or low to come late, often in the hour before London. Asia's early range is a poor guide to its full range.
