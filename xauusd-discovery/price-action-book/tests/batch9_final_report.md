# Batch 9 report: every remaining testable claim

Protocol: `batch9_final_protocol.md` (pre-registered; amendment A1 = random checks, nothing to fix). Code: `batch9_final_code.js`.

**Data:** OANDA:XAUUSD 15m.
- **2026:** live, 20,987 bars.
- **Earlier years:** Bar Replay loads, about 21,500 bars each, covering roughly February to December of each year.
- The chart was restored afterwards (replay off, 1m, autoscale off).

**How to read the numbers:**
- **Excess** = how much more often the book's prediction came first than random movement would give. +0.05 = 5 points more often.
- **"vs null"** = the real share minus the share in 200 copies where each bar's direction was randomised but its time and size kept.

## Discovery (2026) and validation (2024–25)
| Test | Book claim | Book expects | 2026 (n) | 2024–25 (n) | 2024–25 p |
|---|---|---|---|---|---|
| M06a | Join momentum after 3 non-climactic trend bars | > 0 | −0.135 (37) | +0.083 (84) | 0.15 |
| M06c | Enter at the close of a big spike bar | > 0 | +0.079 (95) | +0.021 (216) | 0.57 |
| M13a | Strong signal bars do *worse* than weak ones in strong trends | **< 0** | **+0.105** (691; strong +0.057 vs weak −0.048) | −0.020 (1,425; +0.009 vs +0.028) | 0.47 |
| B5 | Micro equal lows/highs inside a spike → continuation | > 0 | +0.059 (93) | +0.053 (190) | 0.17 |
| Z10 | Fade a strong trend only after a trend-line break and a strong reversal bar | > 0 | −0.063 (88) | +0.004 (132) | 0.95 |
| T121 | Waiting one bar after a US 8:30 ET release beats entering on the release bar | > 0 | −0.018 (56) | 0.000 (116) | 1.00 |
| M13b | The biggest bar of a trend day is counter-trend (vs null) | > 0 | +0.085 (78 days; 33% vs 25%) | +0.049 (167; 30% vs 25%) | 0.19 |
| M13c | Quiet first NY hour → trend session (lowest minus highest third, vs null) | > 0 | −0.019 | −0.045 | 0.36 |
| M22 | A very small late range expands before the close (vs null) | > 0 | −0.055 (87% vs 93%) | −0.006 (90% vs 90%) | 0.93 |
| LC | Counter-move at 14:00–15:00 ET (vs null) | > 0 | +0.003 (50% vs 50%) | +0.022 (52% vs 50%) | 0.54 |

**Holm (10 tests, α = 0.10):** the smallest validation p is 0.15 against a first threshold of 0.01. **Nothing passes.**

## Validation verdicts (committed before the holdout)
**All ten: not supported.**
- **Sign flips between periods:** M06a, M13a, Z10.
- **Wrong sign:** M13c, M22.
- **About zero:** T121, and LC (inside its ±0.03 lean band).
- **Same sign as the book in both periods but not significant:** M06c, B5, M13b. The holdout is run for information on all ten, mainly to see whether these three persist.

**Descriptive notes:**
- After a US 8:30 ET release, waiting one bar made no difference (excess −0.004 both ways in 2024–25). The first move after a release is a coin flip whether you enter on the bar or after it.
- A tiny 15:00–16:00 range breaks out in the next hour about 90% of the time, but random paths do the same. That's mechanics, not a signal.
