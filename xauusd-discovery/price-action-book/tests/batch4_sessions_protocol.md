# Batch 4 protocol: session structure (M14, M15, M16)

**Status: pre-registered, 18 Dec 2026 09:35 UK. Frozen on commit.** No results have been computed. Amendments go at the bottom, before the affected results are seen.

**Instrument:** OANDA:XAUUSD, 15m bars. All times are UK.
**Sessions** (the user's): Asia 00:00–07:00, London 08:00–12:00, New York 13:00–17:00. Each session is treated as the book's "day".

**Book basis:**
- **M14:** Part IV intro, ch 21–24: the opening-range size predicts the day type.
- **M15:** ch 12 and 23: the day's high or low usually forms early (about 50% in the first 5 bars, about 90% in the opening range).
- **M16:** ch 25: trend resumption, a strong first move → a quiet middle → a late resumption.

## Null model: shuffle within the session
- For questions about *order* (M15), each session's 15m bars are **reshuffled randomly 200 times** and the path is rebuilt from each bar's shape (high, low and close relative to its open, chained from the session open).
- This keeps every bar's size and the session's volatility, and **destroys only the order**. The null probability is the share of shuffles where the event happens.
- **Excess = real indicator − null probability**, averaged over sessions.
- A random walk gives an excess of about 0; this is checked on synthetic data before real data is used.

## Definitions
| Term | Definition |
|---|---|
| **Session-ADR (sADR)** | Mean high–low of the last 14 completed sessions of the same type |
| **ADR** | Mean daily range of the last 14 trading days (built from 15m bars) |
| **Opening range (OR)** | The first 4 bars (the first hour) of the session |

### M15: early extremes
- **Indicator:** the session's high **or** low is set within the first 4 bars (one hour). Also reported: within the first 2 bars.
- **Primary:** the excess vs the shuffle null, separately for **Asia, London and NY** (3 tests).
- **Book claim:** a strong early-extreme tendency, i.e. excess > 0.

### M14: opening-range size and the rest of the session
- **OR ratio** = OR high − low divided by sADR. **Rest-range ratio** = (session high − low) − (OR high − low), divided by sADR.
- **Trend session** = session range ≥ 1.0 × sADR **and** the close in the outer 25% of the session range.
- **Primary:**
  - **M14a:** Spearman ρ between the OR ratio and the rest-range ratio, all sessions pooled. The book implies small OR → breakout and expansion, i.e. ρ < 0. Volatility clustering would give ρ > 0. Two-sided.
  - **M14b:** the trend-session rate in the **lowest OR-ratio tercile − the highest tercile** (book: > 0). The tercile cut points are fixed from discovery data.

### M16: London trend → lull → NY resumption
- **Strong London** = |close at 12:00 − open at 08:00| ≥ 0.5 × ADR, **and** the 12:00 close in the outer 25% of the 08–12 range, in the move's direction d.
- **Lull** = the bars from 12:00 to 13:30. Lull range ≤ 0.4 × |London move|.
- **Outcome:** from the 13:30 close, which side of the lull range is reached first (by 15m highs and lows, until 17:00, with no horizon beyond 17:00; unresolved counted)?
  - T = the lull extreme in direction d; S = the opposite lull extreme.
  - p0 = the martingale value from the 13:30 close.
- **Primary M16:** excess = hit − p0 on strong-London days (book: > 0).
- **Secondary:**
  - the same excess on all days (direction = the London move's sign);
  - the NY move in direction d divided by the London move (book: about 1);
  - the rate of a "fake break against d first, then a break with d".

## Data and splits
| Split | Data |
|---|---|
| **Discovery** | Live chart 15m, 3 Feb – 16 Dec 2026. **Already seen** in the earlier session studies, so it is discovery only |
| **Validation** | Two Bar Replay 15m loads, each with its replay point at the last trading Friday 20:50 UTC of the year: **2025** (26 Dec 2025) and **2024** (27 Dec 2024). Each gives about 11 months of 15m bars; the coverage is recorded. Overlapping days are used once |
| **Holdout** | Two Bar Replay 15m loads, with replay points **31 Dec 2021** and **27 Dec 2019** (20:50 UTC) |

- A session is used only if it has at least 90% of its expected bars.
- Sessions in the first 20 trading days of each load are skipped, so sADR and ADR are complete.

## Statistics and decisions
- **Primary family** (Holm, α = 0.10, on validation):
  1. M15 Asia;
  2. M15 London;
  3. M15 NY;
  4. M14a;
  5. M14b;
  6. M16.
- **Bootstrap:** the day-block bootstrap with 10,000 resamples. For M14a, the bootstrap resamples days and recomputes ρ.
- **"Supported"** = same sign in discovery and validation, Holm-significant in validation, and same sign in the holdout.
- **Reported next to the book's figures:** the raw rates (e.g. "the session extreme in the first hour: X%" vs the shuffle null Y%).

## Amendments
- **A1 (18 Dec 2026, 09:50 UK, before any real data).** The random-walk check showed that **M14 as written is mechanically biased**. On pure noise, Spearman ρ(OR ratio, rest-range ratio) was −0.20 to −0.28 (p ≈ 0), and the low − high tercile trend-rate difference was −0.05 to −0.17. That happens because a wide opening range "uses up" part of the session range by construction.

  **Fix:** M14 outcomes are compared with a null that **keeps the first hour's 4 bars and reshuffles the remaining bars** 100 times per session. This preserves their sizes and destroys only their order.
  - **M14a** becomes ρ(OR ratio, rest-range excess), where the excess is real − null.
  - **M14b** becomes the tercile difference in trend-session excess (real − null probability).

  After the fix, three random-walk seeds gave ρ of +0.016, −0.007 and +0.032, and tercile differences of +0.02, −0.05 and −0.01, all non-significant. The raw (mechanical) ρ is still reported for context. M15 and M16 checked clean (M15 excesses within ±0.05, all p > 0.14).
