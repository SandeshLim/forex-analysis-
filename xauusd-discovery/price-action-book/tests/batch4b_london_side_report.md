# Batch 4b report: which side of London's first hour holds?

**Protocol:** `batch4b_london_side_protocol.md`. **Code:** `batch4b_london_side_code.js`.
**Run:** 18 Dec 2026, about 10:10 UK, on data already in the browser. The chart wasn't touched.
**Status:** discovery and validation done. **The holdout (new 2022 and 2023 loads) was not opened**, because no rule passed validation. Those years stay untouched.

## Results
"Hit" = the predicted side of the 08:00–09:00 range held until 12:00. "Null" = the same rest-of-session candles in random order.

| Rule at 09:00 | Discovery 2026 | Validation 2024–25 | Verdict |
|---|---|---|---|
| **P1:** the first hour closed up → the FH low holds (mirror for down) | n 213: hit **54.9%** vs null 54.4% (excess +0.005, p 0.81) | n 424: **59.7%** vs 56.5% (+0.032, CI +0.007 to +0.058, p 0.036) | **Not supported.** It misses the Holm threshold (0.033), and discovery was flat |
| **P2:** the first hour swept the Asia high (not the low) → the FH high holds (the sweep reverses) | n 100: **34.0%** vs 34.7% (−0.007) | n 235: **30.6%** vs 30.9% (−0.002) | **Not supported.** The "London takes the Asia high and reverses" idea held only about 31–34% of the time, exactly what chance gives |
| **P3:** the 09:00 close is in the top quarter of the first-hour range → the FH low holds (mirror) | n 102: **65.7%** vs 65.5% (+0.002) | n 247: **67.6%** vs 66.9% (+0.007) | **Not supported** |

**Trade versions** (exploratory; entry at 09:00 in the predicted direction, stop beyond the predicted-holding extreme, exit at the 12:00 close, 0.6 points cost):

| Rule | Discovery (R per trade) | Validation (R per trade) |
|---|---|---|
| P1 | +0.00 | −0.08 |
| P2 | −0.29 | −0.29 |
| P3 | −0.07 | −0.08 |

## Reading
1. **The raw percentages are real, but they're geometry, not an edge.**
   - When the 09:00 close is near the top of the first-hour range, the low holds about 66–68% of the time. That's true, but random ordering of the same candles gives the same rate, simply because the low is further away.
   - Nothing in the *order* of price after 09:00 favours the predicted side.
2. **These percentages don't turn into money.**
   - Buying at 09:00 with a stop under the first-hour low and holding to 12:00 lost slightly after costs.
   - When the low holds, the gain to 12:00 is usually smaller than the risk.
3. **The Asia-sweep reversal (a "Judas swing") isn't supported on gold.** After London's first hour takes out only the Asia high, the London high was already in only about a third of the time, the same as random.
4. **Combined with Batch 4:** London does put in one extreme early (confirmed, 72–84%). But at 09:00, simple price cues can't predict *which* extreme beyond what distance alone suggests. The confirmed effect is useful for expectations ("London rarely makes both a new high and a new low after 09:00"), not as a directional signal.

## Saved for later
- The 2022 and 2023 15m holdout years remain untouched.
- **Possible follow-up ideas (not tested):** whether news days (US data at 13:30, or London data at 07:00 and 09:30) change the early-extreme rate; and whether the first-hour range *size* relative to sADR predicts holding.
