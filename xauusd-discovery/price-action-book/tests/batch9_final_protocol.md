# Batch 9 protocol: every remaining testable claim

**Status: pre-registered, 19 Dec 2026 09:00 UK. Frozen on commit.** No results have been computed.

**Why:** the user asked on 19 Dec to test everything the book claims, to reach a full conclusion. These are all the items in `SYNTHESIS.md` not yet tested: M06, M13, M22, Z10 and B5, plus the "do later" items (the late-session counter-move and T121, news-release entry delay).

**Instrument:** OANDA:XAUUSD, 15m bars. UK time unless marked ET (New York).

## Common rules
These are the same as in Batches 6–8:
- ATR14 and EMA20.
- **Trend bar:** body ≥ 0.5 × range.
- **Strong trend d:** the last 10 closes on the d side of the EMA.
- **Probability tests:** from reference price P (the close of the decision bar), T = P + d × ATR and S = P − d × ATR. Hit = T first, with no time horizon; a bar touching both counts 0.5. **Excess** = hit − p0, where p0 = 0.5 from the close.
- **Overlap:** a new event of the same test can't start until the previous one has resolved or 20 bars have passed.
- **Mirror:** every test includes its mirror image.
- **Two kinds of null:**
  - **Excess tests** (M06a, M06c, M13a, B5, Z10, T121) compare with the martingale p0 and are checked on random paths first.
  - **Frequency tests** (M13b, M13c, M22, LC) compare the real share with **200 sign-flip replicates**: every bar keeps its time and size but gets a random direction (the batch 4c null), so volatility timing is kept. The p-value = the share of replicates at least as far from the null mean as the real value (two-sided).
- **Statistics:** day-block bootstrap with 10,000 resamples for the excess tests. Holm over the **10 primary tests** at family α = 0.10.

## The tests
| Code | Book claim (ref) | Definition | Statistic and book sign |
|---|---|---|---|
| **M06a** | Join strong momentum after N non-climactic with-trend bars (ch 6, 11, 16) | Strong trend d. Bars i−2, i−1 and i are all trend bars in d, each closing beyond the prior close, each with range < 2 × ATR. Bar i−3 didn't already complete such a run. Enter at the close of i | Excess > 0 |
| **M06c** | Enter at the close of a big spike bar in strong momentum (ch 6, 18) | Strong trend d. Bar i is a trend bar in d with range ≥ 2 × ATR(i−1), body ≥ 0.7 × range, and a close beyond the prior close | Excess > 0 |
| **M13a** | In strong trends, high-quality with-trend signal bars do worse than weak ones (BB+, T109) | Up-trend context: EMA rising over 10 bars and ≥ 10 of the last 12 closes above it. **Pullback:** ≥ 2 consecutive lower lows ending at bar i−1. **Signal bar i** closes up. **Strong signal:** body ≥ 0.6 × range, close in the top 20%, range ≥ 0.8 ATR. **Weak signal:** body ≤ 0.3 × range or close in the lower half. Enter at the close of i (mirror for down) | Excess(strong) − excess(weak) **< 0** |
| **M13b** | The biggest bar of a trend day is often counter-trend (T110) | **Trend day:** the trading day's (23:00–22:00 UK) \|close − open\| ≥ 0.6 × its range. Counter = the day's largest-range 15m bar is coloured against the day's net move | Share counter − sign-flip null **> 0** |
| **M13c** | Quiet starts lead to big trends (BB) | NY session. First hour = the 13:00–13:45 bars; its range ÷ ADR14, split into thirds within the data split. **Trend session:** \|16:45 close − 13:00 open\| ≥ 0.6 × the NY range | P(trend \| lowest third) − P(trend \| highest third), minus the same under the null, **> 0** |
| **M22** | An unusually small late range expands before the close (T118) | NY. Range of the 15:00–15:45 bars ≤ the 10th percentile within the split. **Expansion:** a 16:00–16:45 bar trades beyond that range | P(expansion \| small) − null **> 0** |
| **LC** | A late-session counter-move happens at 11:00–12:00 Pacific (R, T116) | **Window:** the 14:00–14:45 ET bars. **Day so far:** from the 9:30 ET open to the 14:00 ET open, only days where \|net\| ≥ 0.5 × the range so far. Counter = the window's net move is against the day's net | Share counter − null **> 0** |
| **B5** | Micro equal highs/lows inside a spike → continuation (KK) | Bars i−2 and i−1 are trend bars in d, each closing beyond the prior close. Bar i's low is within 0.05 ATR of bar i−1's low (for d = up; mirror for down). Enter at the close of i, with d | Excess > 0 |
| **Z10** | Fade a strong trend day only after a trend-line break and then a strong reversal bar (ch 17) | **Strong trend:** ≥ 20 consecutive closes beyond the EMA at bar j−1. **Break:** bar j closes beyond the opposite side of the previous 10 bars. **Signal:** within the next 10 bars, a strong reversal bar k (trend bar against d, body ≥ 0.6 × range, close in the outer 20%, range ≥ 1 ATR). Enter against the trend at the close of k | Excess > 0 |
| **T121** | Don't enter on a report; wait 1–2 bars (ch 21, p. 386) | **Release bar:** the 15m bar starting 8:30 ET on Thursdays (weekly jobless claims) and on the first Friday of each month (the jobs report). ATR is taken from the bar before. **Immediate:** d = the colour of the release bar, entry at its close. **Wait:** d = sign(8:45 close − 8:30 open), entry at the 8:45 bar's close | Excess(wait) − excess(immediate) > 0, paired by day |

## Splits
| Split | Data |
|---|---|
| **Discovery** | Live 15m, 3 Feb – 18 Dec 2026 |
| **Validation** | 2024 and 2025 (15m Bar Replay loads) |
| **Holdout** | 2019, 2021, 2022 and 2023 (15m Bar Replay loads), pooled |

**Supported** = same sign as the book in discovery and validation, Holm-significant in validation, and the same sign in the holdout. Validation verdicts are committed before the holdout. A holdout effect inside ±0.02 is read as no evidence.

## Random checks (before real data)
Run every test on sign-flip copies of the discovery bars. The excess tests should be about 0, and the frequency tests should match their own null. Any bias is fixed by amendment.

## Chart handling
- Bar Replay is used only to load history: select a date, read the bars, then close replay.
- Recorded before and restored after: the resolution, autoscale and replay state.
- Never used: any buy, sell or close function.

## Amendments
- **A1 (19 Dec 2026, 09:20 UK, before real data). Random check: no change to the tests.**
  - **Excess tests:** 10 synthetic years each. Means: M06a +0.008, M06c −0.006, M13a −0.006, B5 +0.019, Z10 +0.004, T121 −0.020. All are within the sampling noise (one-year spread about ±0.05; T121 has only about 64 events a year).
  - **Frequency tests:** 36 synthetic years, real vs 40 sign-flips each. Mean differences: M13b −0.001, M13c +0.005, M22 +0.020 (se 0.014), LC +0.012 (se 0.007). No correction.
  - M22 and LC lean slightly positive, so a real difference within ±0.03 is read as no evidence for those two.
