# 02 — Part I introduction: Price Action (book pp. 35–53; figure PI.1)

Our own words. Tags: [AUTHOR] / [INTERP] / [TEST-CANDIDATE].

## Core ideas
1. **The first question is always "trend or not?"** (p. 36). [AUTHOR] Every decision, even about a single bar, starts with whether the market is trending.
   - In a **trend**: assume it continues and enter with the trend, even buying near the highs.
   - In a **trading range**: fade, buying low and selling high.
   - Named patterns (triangles, head and shoulders) are just trading ranges; the label is irrelevant.
   - [TEST-CANDIDATE] This is the backbone of the whole book. We need an objective **regime classifier** (trend or range), defined **before** testing, and every setup is then tested separately by regime.
2. **The 50–50 default, and when it shifts** (pp. 36–37, 39). [AUTHOR]
   - The odds are about 50–50 most of the day, drift to 60–40 at times, and are 70%+ during a strong spike for a few bars.
   - **Specific claim (p. 37):** during a strong breakout, a target X **smaller than the current breakout's height**, with an equal stop X, wins about **60%** of the time.
   - [TEST-CANDIDATE] **High priority, because it is exact.** Define "strong breakout" before testing. Enter at a bar close inside a breakout of height H with target = stop = X < H (for example X = H/2). P(win) should beat 50% after costs. Compare with the same X in non-breakout bars.
3. **Behaviour just after a breakout predicts its fate** (pp. 37–38). [AUTHOR]
   - If after a breakout each bar makes a **higher high and higher low**, price will probably be higher later.
   - If the breakout bar is followed by a **small inside bar** and then a bar that trades **below** that inside bar, the chance of a **failed breakout** rises a lot.
   - [TEST-CANDIDATE] Exact and testable: breakout bar → inside bar → break of the inside bar's low, vs. the follow-through pattern. Measure P(return inside the range).
4. **Patterns evolve** (p. 38). [AUTHOR] A small flag breaks out for a scalp, then grows into a bigger flag, which can break either way. Opposite patterns can coexist inside a range. [INTERP] This is a warning against labelling. Tests should define behaviour, not names.
5. **Every bar's high is resistance and every low is support** (p. 38). [AUTHOR] [INTERP] This can't be falsified in a useful way, so we note it and don't test it.
6. **The 40% of the time it goes wrong** (pp. 39–40). [AUTHOR] Most scalps are only about 60% certain, so always have a plan for the opposite outcome. Even top traders rarely beat about 70%.
7. **Fundamentals pundits on television** (pp. 40–41). [AUTHOR] TV forex trades are often just "buy a pullback in a bull trend, stop below the swing low, target 2× risk". [INTERP] That plain trend-pullback trade is a good **benchmark** for our tests.
8. **Market depth and order books** (pp. 41–42). [AUTHOR] The author argues they're not useful to individuals, because the algorithms are faster. Not relevant to us: we have no depth data.
9. **Price action is mostly the result of institutional activity, not its cause** (pp. 42–43). [AUTHOR] A setup is the first visible phase of a move already under way. **Trapped traders** are exploitable: if stops are likely one tick below a bar, a sell stop there can profit as those traders are forced out. [TEST-CANDIDATE] This links to our failed-breakout and sweep research.
10. **Institutions defend entries and buy pullbacks** (p. 43). [AUTHOR] Large orders are filled in pieces as price rises, so strong trends keep going without pullbacks.
11. **Why price reverses at a level** (pp. 43–44). [AUTHOR] Many firms use different technical points; a turn happens where **enough of them cluster**. Then profit-taking and quant counter-positions arrive.
    - [INTERP] This is the "confluence" idea behind our zone scores.
    - Our tests found that **single** levels (50%, Fibonacci) carry no edge. Primary zones with many sources did modestly better than control bands (45% vs 37%).
    - This is the clearest bridge between the book and our research. Next test: **does the number of independent sources predict the reaction rate**, in a dose-response pattern?
12. **Reward and risk** (p. 44). [AUTHOR]
    - A stop **larger** than the target needs a win rate of about 70%+, which few traders achieve.
    - Beginners should take **swings with reward ≥ 2× risk**, expecting a **40–50%** win rate.
    - The best math is often during strong breakouts, where a swing trade can win 60%+.
13. **The entry bar's low is often tested exactly** (p. 45). [AUTHOR] After a long entry, a pullback often comes down to **exactly** the entry bar's low and holds; the author reads this as size protecting stops. [TEST-CANDIDATE] Is the frequency of exact-tick tests above chance? Gold data is OANDA CFD quotes, so a "tick" here means price precision, not exchange prints. This is a weaker test on our feed.
14. **A failed high 2 means at least one more leg** (p. 45). [AUTHOR] If a high 2 entry fails by trading below the two-legged pullback's low, assume at least one more leg down. [TEST-CANDIDATE] P(extra leg) after a failed high 2 / low 2.
15. **High-frequency trading, algorithms and extremes** (pp. 45–50). [AUTHOR]
    - Algorithms may strengthen trend persistence, and may make range breakouts fail more often.
    - **Extremes don't last**, for example a run of consecutive trend bars, or many days away from the EMA. Firms fade extremes.
    - **But don't fade a trend unless very confident.**
    - [TEST-CANDIDATE] Rank how extreme a reading is against history (bars since the last EMA touch, consecutive trend bars, range vs average). Measure what follows **with-trend vs counter-trend**. The author predicts that fading pays only at true historical extremes, and even then poorly.
16. **Reports and news** (p. 48). [AUTHOR] Computers have an edge right after a report. Don't compete; read the chart's consensus afterwards. The end of the day is also harder for tired humans.
    - [INTERP] Gold's 13:30 UK US data releases fit this. Our live log already suggests **waiting out the release bar**.
    - [TEST-CANDIDATE] Compare the outcome of setups that form in the 15 minutes after a release vs at other times.
17. **Bar-close manipulation** (pp. 52–53). [AUTHOR] In strong trends, a reversal bar can flip its look in the last seconds before it closes. **When trading against a strong trend, wait for the signal bar to close, then enter on a stop one tick beyond it.** [INTERP] This matches our "15m close back inside" rule. Testable: stop-entry beyond the signal bar vs a limit or market order at its close.
18. **How to learn** (p. 53). [AUTHOR]
    - Study printed charts for every move that offered your target, and find the repeatable patterns.
    - Take partial profits, move the stop to breakeven, and let the rest run.
    - "Many patterns have a 70%+ success rate."
    - [INTERP] That 70% claim is the author's own and unmeasured. We record it as a hypothesis and expect it to come out lower on gold after costs.
19. **Fibonacci and Elliott** (p. 53). [AUTHOR] Fibonacci retracements are approximations that mostly fail. The first pullback in a new trend often retraces about 62%, but not reliably enough to buy there with a limit order. A good Fibonacci level coincides with a pattern that is tradable on its own. Elliott waves are usually only clear long after the entry.
    - [TEST] **Consistent with our own 13-year test:** Fibonacci and 50% levels held no more often than ordinary levels (`../../pwh50_report.md`).
    - [TEST-CANDIDATE] P(first pullback depth ≈ 0.62 ± 0.05) vs other depths in a new trend. Cheap to run with our existing engine.

## Figure PI.1 (pp. 51–52): two-legged pullbacks
- [AUTHOR] ABC pullbacks are reliable setups in the trend direction. On the figure:
  - In the bull leg, bar 3 is the A leg, bar 4 the B leg (a high 1) and bar 5 the C leg; the bar after 5 is the **high 2** entry.
  - In the bear leg, bar 13 is a **low 1** and bar 15 a **low 2**.
  - The C leg often does not pass the A leg (a "sideways ABC").
- [AUTHOR] Scalpers' targets (for example a four-tick E-mini scalp needs a six-tick move) shape small price behaviour; a **five-tick failure** often sets up the opposite trade.
  - [INTERP] For gold, translate this into an ATR fraction. "Target just missed, then reversal" becomes a test for reversal likelihood once price stalls just short of a typical target.

## Candidate rules added (numbered with the intro's A–H)
- I. **Regime classifier** (trend vs trading range). Required before any other test. (p. 36)
- J. **60% rule in strong breakouts:** X < the breakout height, target = stop. (p. 37)
- K. Breakout bar → inside bar → break against the breakout = failure signal. (pp. 37–38)
- L. **Confluence dose-response:** reaction rate vs number of independent level sources. This links directly to our zone ranking. (pp. 43–44)
- M. Failed high 2 / low 2 → extra leg. (p. 45)
- N. Extremes: bars since the EMA touch and consecutive trend bars, ranked as historical percentiles; what follows with-trend vs counter-trend. (pp. 49–50)
- O. Setups right after a release vs at other times. (p. 48)
- P. Stop entry beyond the signal bar vs entry at its close. (p. 53)
- Q. First-pullback depth near 62% vs other depths. (p. 53)
