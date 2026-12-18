# Batch 6 protocol: the book's signal-bar patterns (B1, B2, B3, B4, B6, B7)

**Status: pre-registered, 18 Dec 2026 11:00 UK. Frozen on commit.** No results have been computed.

**Why:** the user asked on 18 Dec to keep going with the book. These are the remaining mechanical bar-level claims from Part I (ch 5–8) and ch 16 (`SYNTHESIS.md` Tier C, group B).

**Instrument:** OANDA:XAUUSD. **Primary timeframe:** 15m. 1H and 4H are exploratory.

## Common rules
| Term | Definition |
|---|---|
| **ATR** | 14-bar ATR at the signal bar |
| **EMA** | EMA20 |
| **Trend bar** | \|close − open\| ≥ 0.5 × range |
| **Entry** | A stop entry one tick beyond the signal bar's extreme in direction d, valid for the next 3 bars; otherwise no event. P = the entry level |
| **Outcome** | T = P + d × ATR, S = P − d × ATR, so **p0 = 0.5**. Resolved on later bars with no horizon |
| **Fill bar** | If the fill bar also reaches T or S, the outcome is 0.5 (the order is unknown) |
| **Excess** | Hit rate − 0.5. A day-block bootstrap gives the CI |
| **Overlap** | A new event can't start until the previous event of the same test has resolved or 20 bars have passed |

## Tests
- **B1: two-bar reversal at a low** (ch 6, p. 103). Mirror at highs.
  - **Pattern:** bar 1 is a bear trend bar whose low is the lowest of the last 10 bars. Bar 2 is a bull trend bar with range 0.7–1.3 × bar 1's range, and the two overlap by more than 75% of bar 1's range.
  - **Entry:** above max(bar 1 high, bar 2 high), i.e. "beyond both bars".
  - **Book:** excess > 0.
- **B2: outside-bar breakout** (ch 7).
  - **Pattern:** an outside bar with range ≥ 1.5 × the prior bar's range.
  - **Entry:** a stop beyond whichever extreme of the outside bar breaks first, in that direction.
  - **Book:** breakout entries on outside bars are poor, so **excess < 0**.
- **B3: inside bar after a breakout bar** (ch 6, pp. 107–108).
  - **Pattern:** the breakout bar is a trend bar that closes beyond the high (low) of the prior 10 bars, with range ≥ 1 × ATR. The next bar is an inside bar.
  - **Entry:** beyond the inside bar in the breakout direction.
  - **Primary:** the hit rate when the inside bar's colour is *with* the breakout, minus when it's *opposite*.
  - **Book:** > 0.
- **B4: ii breakouts** (ch 6, pp. 108–109).
  - **Pattern:** two consecutive inside bars.
  - **Entry:** whichever side of the second inside bar breaks first.
  - **Trend** = the sign of (close − EMA) at the second inside bar.
  - **Primary:** hit(counter-trend breakouts) − hit(with-trend breakouts).
  - **Book:** > 0 (with-trend ones are often final flags, counter-trend ones can reverse).
- **B6: shaved-close bar in a strong trend** (ch 6, p. 110).
  - **Pattern:** in a bull trend state (the last 20 closes above the EMA), a bull trend bar with close ≥ high − 0.05 × range.
  - **Entry:** above its high.
  - **Book:** excess > 0.
- **B7: reversal-bar quality at a 20-bar low** (ch 5, pp. 87–90).
  - **Pattern:** a bull bar whose low is the lowest of 20 bars.
  - **Strong:** close in the top 25% of the range, lower tail ≥ 1/3 of the range, body ≥ 1/3 of the range.
  - **Weak:** close between 40% and 60% of the range.
  - **Entry:** above the bar's high.
  - **Primary:** hit(strong) − hit(weak).
  - **Book:** > 0.

**Mirror rule:** each test includes its mirror image (highs and bear bars) and pools both sides.

## Data and splits
| Split | Data |
|---|---|
| **Discovery** | 15m live, 3 Feb – 16 Dec 2026 |
| **Validation** | The 15m replay loads for 2024 and 2025 (in memory) |
| **Holdout** | New 15m replay loads for 2022 and 2023 (untouched), only if any test passes validation |

- **Exploratory:** 1H (2023–26) and 4H (2014–26), discovery and validation dates as in Batches 2 and 3.
- **Primary family:** the six 15m tests. Holm, α = 0.10, two-sided, on validation.
- **"Supported"** = same sign in discovery and validation, Holm-significant in validation, and same sign in the holdout.

## Amendments
- **A1 (18 Dec 2026, 11:10 UK, before real data).** The random-walk check found a small **positive bias** (+0.01 to +0.04; B2 p = 0.007 on one seed). With a stop entry, the price usually closes the fill bar *beyond* the entry level, so a later path starting from that close is nearer T than S.
  **Fix:**
  - **(i)** if the fill bar touches T or S, the event is neutral (hit 0.5, p0 0.5);
  - **(ii)** otherwise p0 = |fill-bar close − S| / |T − S|, and the excess = hit − p0;
  - **(iii)** the difference tests (B3, B4, B7) compare **excesses**, not raw hit rates.

  After the fix, three seeds gave excesses within ±0.04 (one p = 0.04 out of 18 statistics, as chance would produce).
- **Note on Batch 5 M18:** the same fill-bar bias applies there (its random-walk check showed +0.003 to +0.054). Its verdict ("not supported", the sign flips) is unchanged, but its +0.06 validation figure is probably partly this bias.
