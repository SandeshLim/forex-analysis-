# 01 — Introduction (book pp. 1–34; figures I.1–I.4)

Notes are in our own words. Tags: [AUTHOR] / [INTERP] / [TEST-CANDIDATE].

## A. The author's worldview (pp. 1–24)
1. **Every bar carries information** (p. 5, p. 12). [AUTHOR] The author reads each bar against the previous few. In particular, how a bar's open, high, low and close compare with nearby bars is said to tell a lot about what comes next.
2. **Institutions make up most of the market** (pp. 2–4). [AUTHOR] Every trade has a profitable party on the other side, and stops are not "hunted": price reaches a level only if large players want to trade there.
   - [INTERP] This conflicts with our "equal highs get run" observation (15 Dec). That is fine: neither claim is proven. Price data alone cannot tell us **who** traded, so we test behaviour, not intent.
3. **Computers and statistics set the path** (pp. 3–4). [AUTHOR] Fundamental players set direction and target, and algorithms set the path. The author expects measured moves and support/resistance to become more precise. [INTERP] Testable: are measured-move targets on gold hit more often than chance? (Phase 6.)
4. **Patterns are the same on every timeframe and in every era** (pp. 7–8, 24; figs I.1 and I.4). [AUTHOR] Patterns are fractal: an intraday "crash" looks like a daily one. [INTERP] This is a **hypothesis**. We test each setup per timeframe instead of assuming it transfers.
5. **The best reversals first break a trend line with momentum, then test the old extreme** (p. 10). [AUTHOR] Trading a divergence without a prior counter-trend surge that breaks a trend line is described as a losing strategy. [TEST-CANDIDATE] "Major trend reversal = trend-line break, then a test of the extreme."
6. **Indicators and extra confirmations** (pp. 9–11). [AUTHOR] The author uses one chart and a 20-bar EMA, and argues that extra indicators, Fibonacci levels and wave counts mostly confirm what price already shows.
   - [INTERP] Our own results agree in part: the 50% and Fibonacci levels showed **no** edge (`pwh50_report.md`).
   - We will still test every added condition rather than reject it on principle.
7. **Volume** (p. 12). [AUTHOR] A big volume spike sometimes appears near the end of a bear trend, but the author does not find it reliable enough to use. [INTERP] Our tick-volume factor ("high relative volume") gave only a small, generic lift. That is consistent.
8. **The 50–50 baseline** (pp. 13–14). [AUTHOR] For an equal-distance target and stop, the directional probability is about 50% most of the time. A strong trend might push it to 60–70% briefly, then price drifts back to uncertainty, usually at a measured move or at support/resistance.
   - [INTERP] This is exactly the baseline our level tests found (about 47% with conservative ties).
   - **Any setup we test must beat this baseline after costs.**
9. **Persistence, not mean reversion** (p. 22). [AUTHOR] In a trend, most reversal attempts fail; in a trading range, most breakout attempts fail. The author puts the chance that "what just happened continues" at about 70%. [TEST-CANDIDATE] Measure on gold:
   - after a trend is defined, how many counter-trend signals fail;
   - inside a defined range, how many breakouts fail.
10. **Ignore the news, read the chart** (pp. 14–18; figs I.2 and I.3). [AUTHOR] For example, a strong earnings gap-up later collapsed (I.2). Also, a huge rally inside a weekly bear market is "probably a bear flag" until it makes higher highs and higher lows (I.3). [INTERP] For gold we measure the effect of news bars rather than ignore it (see 00_terms).
11. **Pullback depth** (p. 18). [AUTHOR] After a strong, fast trend, the first pullback usually leads to a test of the extreme. The odds drop a lot if the pullback retraces **75% or more**. [TEST-CANDIDATE] P(retest of the extreme) by pullback depth: under 50%, 50–75%, over 75%.
12. **Don't drop to a 1-minute chart to tighten stops** (pp. 19–20). [AUTHOR] It leads to cherry-picking and gets you stopped out. [INTERP] Relevant to our zone rule, which uses a 1m confirmation. We should test whether that 1m step adds value or just adds noise.
13. **Gambling, martingale and discipline** (pp. 20–23). [AUTHOR] Doubling up after losses fails in practice. Discipline means waiting for the best setups. Losses lead people to take more risk.
14. **Time zone note** (p. 25). The book's charts are in Pacific time on the 5-minute E-mini. [INTERP] Session timings in the book do not map directly onto gold's UK sessions.

## B. Checklists for "strength" (pp. 26–33). These are the most testable material in the introduction.
The author lists features of **strong trends** (pp. 26–28), **strong breakouts** (pp. 28–30), **good reversal bars** (pp. 30–31) and **strong reversals** (pp. 31–33). We turn the measurable ones into features, all known at bar close.

| Feature (the book's idea in our words) | Page | How we measure it (no look-ahead) |
|---|---|---|
| Most bars are trend bars in the trend direction | 26 | Share of bars in the last N with body/range ≥ 0.5 in the trend direction |
| Little overlap between consecutive bodies | 26 | Mean body overlap ratio over the last N bars |
| Small tails on trend bars; bars open on their low and close on their high | 26 | Mean (top tail + bottom tail)/range on trend bars |
| Gaps between bodies (open beyond the prior close) | 27 | Count where open > prior close in a bull run |
| **Micro measuring gap**: the bars before and after a strong trend bar do not overlap | 27, 28 | low[t+1] ≥ high[t−1] for bull (known at the close of t+1) |
| No big climax bars; few unusually large bars | 27 | Max range / ATR in the move |
| Largest bars often counter-trend (they trap faders) | 27 | Compare the size of counter-trend vs with-trend bars |
| No meaningful trend-channel-line overshoots | 27 | Needs a channel-line definition (Part II) |
| **20+ bars without touching the EMA** | 27 | Count of consecutive bars with no EMA touch |
| Small, infrequent, mostly sideways pullbacks (under about 25–33% of average range) | 27 | Largest pullback / ADR; bars between pullbacks |
| No two consecutive closes on the wrong side of the EMA | 27 | Exact |
| Trend breaks several levels (EMA, swing points, lines) by a wide margin | 28 | Number of prior swing points crossed by more than X·ATR |
| Breakout bar: large body, small tails; bigger is better | 28 | Body/ATR; tail ratio |
| Breakout volume 10–20× average | 28 | Tick volume / 20-bar mean (gold tick volume is a proxy only) |
| The breakout bar spends its time near its high while forming | 28 | Not measurable from OHLC; would need lower-timeframe data inside the bar (1m within a 15m bar) |
| Follow-through: the next 2–3 bars have bodies at least the recent average | 28 | Exact, known after 2–3 bars |
| The spike lasts 5–10 bars with at most one-bar pullbacks | 28 | Exact |
| First pullback only after 3+ bars, lasts 1–2 bars, does not reach the breakout point or entry | 29 | Exact; this is a with-trend continuation test |
| The breakout bar's close is beyond the closes and highs of many prior bars (5 to 20+); reversing closes counts more than reversing highs | 29 | Number of prior closes exceeded by the breakout close |
| Context: resumption after a pullback, or a test of the extreme after a trend-line break | 29, 31 | Needs trend-line definitions |
| Growing pressure inside the range (more and bigger bull bars) | 29 | Bull minus bear body sum inside the range |
| **Reversal-bar quality** | 30–31 | Bull: close > open (or close > midpoint); lower tail 1/3–1/2 of range; small upper tail; close above the prior close and above more than one prior high; little overlap; next bar is not a doji inside bar |
| Strong reversal: second attempt; came after a channel-line overshoot; reverses a significant swing point; the test of the extreme lacks momentum (overlapping bars); the test fails at the EMA or the old trend line | 32–33 | Partly exact; several need Part II definitions |

[INTERP] These checklists overlap heavily, which is a classic recipe for overfitting. In Phase 6 we will:
- build a small **strength score** from a few features **chosen before testing**;
- test each feature's own contribution (one at a time, then together);
- compare the result with simple momentum and volatility benchmarks.

## C. Bar counting (pp. 33–34)
- [AUTHOR] In a bull pullback (or a trading range), the first bar whose high goes above the prior bar's high is a **high 1**. After that, each new such bar following a lower high adds one: high 2, high 3, high 4. A high 2 corresponds to an **ABC** correction. A **high 3** is usually a wedge bull flag.
- [AUTHOR] A **high 4**: either two high-2 legs in a row (which is itself a high 2 on a higher timeframe), or a small spike-and-channel bear move. If the high 4 fails and price trades below its low, the market is probably no longer pulling back. It is now a bear swing, so wait.
- [AUTHOR] The **low 1–4** count is the mirror image. A failed low 4 means the bears have lost control. They show they have it back by breaking a bull trend line with strong momentum.
- [TEST-CANDIDATE] This is fully codable. We will test:
  - high-2 / low-2 entries in a defined trend;
  - high-3 / low-3 (wedge flags);
  - the outcome after a failed high 4 / low 4.

## Candidate rules added to the Phase 5 list
- A. Trend-line break, then a test of the extreme (major reversal), vs divergence-only (expected to fail). (p. 10)
- B. P(test of the trend extreme) by first-pullback depth, with the 75% threshold. (p. 18)
- C. Persistence: P(a counter-trend signal fails in a defined trend); P(a breakout fails in a defined range). (p. 22)
- D. A strength score from a pre-chosen subset of the checklists, used to predict follow-through. (pp. 26–33)
- E. Micro measuring gap → measured-move hit rate. (pp. 27–28)
- F. Number of prior closes the breakout close exceeds, used to predict follow-through. (p. 29)
- G. Bar counting: high 2 / low 2, high 3 / low 3, failed high 4 / low 4. (pp. 33–34)
- H. Reversal-bar quality score, used to predict entry success. (pp. 30–31)
