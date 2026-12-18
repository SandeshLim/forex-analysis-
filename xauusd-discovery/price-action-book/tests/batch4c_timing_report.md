# Batch 4c report: session-timing effects are volatility, plus an hour map of gold's daily high and low

**Protocol:** `batch4c_timing_protocol.md`. **Code:** `batch4c_timing_code.js`.
**Run:** 18 Dec 2026, about 10:25 UK, on data already in the browser. The chart wasn't touched.
**Holdout (2022/2023):** not opened. No practically relevant test passed, so those years stay untouched.

## Q1: the Batch 4 result re-tested with a null that keeps volatility timing
"Sign-flip null" = every 15m bar stays in its time slot with its size, but its direction is randomised. This removes directional structure and keeps *when* the big candles happen. "Shuffle null" is the Batch 4 null.

| Session (high or low in the first hour) | Real rate | Shuffle null (Batch 4) | **Sign-flip null** | **Excess vs sign-flip**, discovery / validation |
|---|---|---|---|---|
| Asia | 39% / 36% | 49% / 50% | **41% / 37%** | −0.017 / −0.013 (p 0.56) |
| **London** | 72% / 77% | 63% / 64% | **72% / 74%** | **−0.001 / +0.036** (p 0.06) |
| NY | 66% / 65% | 62% / 65% | **66% / 64%** | −0.004 / +0.013 (p 0.54) |

**Verdict:**
- **The Batch 4 London and Asia effects are explained by volatility timing**, not by directional structure.
- London's first hour contains its biggest candles, so it naturally contains one of the session's extremes. Asia's quietest hours are early and its livelier hours come late, so its extremes come late.
- Once the timing of big candles is held fixed, gold's direction adds nothing (London +0.04 at most, not significant, and zero in 2026).
- **Batch 4's "supported" verdict for M15 is revised to "true as a description, explained by volatility timing"** (see the note added to the Batch 4 report). The practical description stays correct: London's extreme usually forms by 09:00, and Asia's late. But it reflects *when gold moves*, not a tendency to reverse after the open.

## Q2: hour map of gold's daily high and low (UK time; trading day 23:00–22:00)
630 trading days (2026 discovery plus 2024–25 validation). Each row shows how often the day's high or low was set in that hour.

| UK hour | Either extreme | High | Low | Sign-flip null |
|---|---|---|---|---|
| **23:00 (day open)** | **20.3%** | 8.6% | 11.7% | 17.2% |
| 00:00 | 8.1% | 3.5% | 4.6% | 8.3% |
| **01:00** | **16.5%** | 8.7% | 7.8% | 12.2% |
| 02:00 | 10.8% | 4.3% | 6.5% | 12.0% |
| 03:00 | 6.7% | 2.7% | 4.0% | 6.0% |
| 04:00 | 2.9% | 0.8% | 2.1% | 3.5% |
| 05:00 | 3.7% | 1.3% | 2.4% | 3.4% |
| 06:00 | 5.2% | 2.9% | 2.4% | 5.1% |
| 07:00 | 5.2% | 2.4% | 2.9% | 5.5% |
| 08:00 | 4.6% | 1.9% | 2.7% | 5.5% |
| 09:00 | 4.6% | 1.7% | 2.9% | 4.9% |
| 10:00 | 4.4% | 2.4% | 2.1% | 3.8% |
| 11:00 | 2.5% | 1.4% | 1.1% | 3.8% |
| 12:00 | 4.8% | 3.3% | 1.4% | 5.1% |
| **13:00** | **11.1%** | 5.7% | 5.4% | 12.9% |
| **14:00** | **14.6%** | 7.3% | 7.3% | 15.6% |
| **15:00** | **16.8%** | 8.1% | 8.7% | 15.6% |
| **16:00** | **11.3%** | 6.5% | 4.8% | 10.6% |
| 17:00 | 8.4% | 5.1% | 3.3% | 7.8% |
| 18:00 | 8.9% | 4.6% | 4.3% | 7.5% |
| 19:00 | 5.4% | 2.7% | 2.9% | 7.9% |
| 20:00 | 9.8% | 5.2% | 4.6% | 11.0% |
| 21:00 | 11.3% | 7.8% | 3.7% | 12.2% |
| 22:00 | 1.7% | 1.1% | 0.6% | 2.0% |

**Practical reading:**
- **The NY window 13:00–17:00 UK holds about 54%** of daily extreme-hours, the single busiest block.
- The **day open and the Asia start (23:00–02:00) hold about 56%**. Partly this is mechanical: the start of any window is a natural place for an extreme.
- **London 08:00–12:00 holds only about 17%** of daily extremes. London often sets the *session's* extreme early, but it rarely sets the *day's*.
- Every hour matches the sign-flip null closely: where gold's daily high and low fall is explained by *when* it is volatile.
- The only Holm-significant hour in validation was **19:00 UK** (fewer extremes than volatility predicts: 4.9% vs 7.7%). It's small, of little practical use, and wasn't taken to the holdout.

## What this changes
1. The project's one "confirmed" pattern (Batch 4, M15) is real as a description but **isn't directional structure**. It's when gold's big candles happen.
2. That makes the overall finding consistent across Batches 1–4: **on OANDA:XAUUSD intraday, the patterns tested so far are explained by volatility and geometry, not by predictable direction.**
3. **What's genuinely usable is *volatility timing*:** when extremes and big moves tend to occur (the NY 13:00–17:00 window, the day open, early Asia). That's useful for when to be watching, where to expect a session's extreme, and how to size stops. It isn't a direction signal.
