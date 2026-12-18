# Batch 6 report: the book's signal-bar patterns

**Protocol:** `batch6_bars_protocol.md` (amendment A1). **Code:** `batch6_bars_code.js`.
**Run:** 18 Dec 2026, about 11:15 UK, on 15m data already in the browser.

**Measure:** a stop entry beyond the signal bar, then whether price moves 1 ATR in the trade's favour before 1 ATR against. It's compared with the random-walk value from the fill bar's close (p0). Excess = hit − p0. For the comparison tests, the difference is between the excesses of the two groups.

## Discovery (2026) and validation (2024–25)
| Test (book claim) | Discovery | Validation | Holm (validation) |
|---|---|---|---|
| **B1:** a two-bar reversal at a 10-bar low or high; entry beyond both bars works | n 202, excess −0.025 (p 0.33) | n 380, +0.020 (p 0.33) | – |
| **B2:** stop entries on outside-bar breakouts are poor (book: < 0) | n 1,013, +0.009 | n 1,839, +0.012 (p 0.21) | – |
| **B3:** after a breakout bar, an inside bar coloured *with* the breakout gives better continuation than one coloured against it | with − against: **−0.115** (p 0.02) | **+0.038** (p 0.36) | – |
| **B4:** ii breakouts against the trend beat ii breakouts with it | −0.025 | −0.035 (p 0.44) | – |
| **B6: a shaved-close trend bar in a strong trend → buying above it works** | n 151, +0.003 (p 0.92) | n 299, hit 54.5% vs p0 48.7%, **+0.058** (CI +0.023 to +0.092, p 0.005) | **pass** |
| **B7:** a strong reversal bar at a 20-bar extreme beats a weak one | −0.008 | +0.040 (p 0.11) | – |

**Validation verdicts (written before the holdout):**
- **B6 goes to the holdout.** Validation is clearly positive and passes Holm. The sign agrees with discovery, though discovery was only +0.003. It's a weak "same sign", which the holdout has to settle.
- **B1, B2, B3, B4 and B7 are not supported.** B3's sign flips, B4 is the wrong way round, and the others are near zero.
