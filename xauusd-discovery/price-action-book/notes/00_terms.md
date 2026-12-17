# 00 — List of terms (book pp. xiii–xxvii)

These are our own paraphrases of the author's working definitions. Each entry gives the page, then the term, the author's sense of it, and a note on **how we could measure it on gold**, which is what turns a definition into something testable. Tags: [AUTHOR] / [INTERP].

## Probability vocabulary (p. xviii, xx, xxvi) — important for honesty
- [AUTHOR] **"Likely", "probably" and "usually"** each mean at least 60%. **"Unlikely"** means at most 40%. These are the author's working estimates, **not measured results**. We treat every such word as a hypothesis to test.
- [AUTHOR] **Directional probability** (p. xiv): for an equal-distance move up or down, the chance hovers around 50% most of the time. [INTERP] This matches our 50% study, where every level held about 47% of the time with a conservative tie rule. Any claimed edge has to beat that baseline.
- [AUTHOR] **Trader's equation** (p. xxiv): probability of a win × reward must exceed probability of a loss × risk. Default guesses are 50/50 when unsure and 60/40 when confident.
  - [INTERP] This is expectancy. Our tests already report it in R after costs.
- [AUTHOR] **Edge** (p. xv): an edge is always small and short-lived, because someone has to take the other side.
- [AUTHOR] **Probability** (p. xx): estimated from recent occurrences, approximate and sometimes misleading.

## Bar types
| Term | Author's sense (paraphrased) | How we would measure it on gold |
|---|---|---|
| Trend bar (p. xxv) | A bar with a body, so there was directional movement | Body / range ≥ a threshold, to be set before testing (for example 0.5) |
| Doji (p. xv) | Small or no body; neither side in control. Size is relative to the timeframe | Body / range < threshold |
| Reversal bar (p. xxi) | A trend bar against the current move; the classic form has a tail on the side it reversed from and closes near its extreme | Bull: close > open, close in the top third, lower tail ≥ a fraction of the range |
| Shaved body (p. xxii) | No tail at one or both ends | Tail ≤ a small fraction of the range |
| Inside bar (p. xvii) | High ≤ prior high and low ≥ prior low | Exact |
| Outside bar (p. xx) | Extends beyond the prior bar on both sides | Exact |
| ii / iii (p. xvii) | Two or three inside bars in a row; a "breakout mode" setup at the end of a leg. A bodies-only version is weaker | Exact |
| ioi, oio, oo (pp. xviii–xix) | Inside–outside–inside and similar sequences; breakout-mode setups | Exact |
| Pause bar (p. xx) | A bar that does not extend the trend | High ≤ prior high in a bull leg |
| Pullback bar (p. xx) | A bar that reverses the prior bar by at least one tick | Low < prior low in an uptrend |
| Signal bar / entry bar / setup (pp. xv, xxii) | The setup is one or more bars. The signal bar is the last bar before the entry bar, and the entry is usually a stop order one tick beyond it | Entry = stop order beyond the signal bar's extreme |

## Pullback counting
- [AUTHOR] **High 1, 2, 3, 4** (p. xvii): in a bull pullback, each bar whose high goes above the prior bar's high counts as a new attempt to resume. The count goes up only after a bar with a lower high appears. A **high 3** is a wedge-type bull flag.
- [AUTHOR] **Low 1–4** is the mirror image for bear flags (p. xviii).
- [INTERP] This can be coded exactly, so the high-2 and low-2 setups are **top candidates for testing**.

## Swings and structure
- **Swing high / low** (p. xxiii): the author uses a one-bar pivot. Our zone method uses a 3-bar pivot, so tests will report both.
- **Higher high, higher low, lower high, lower low** (pp. xvii–xviii); **trending swings** (p. xxvi): three or more swings that trend.
- **Leg and swing** (pp. xviii, xxiii): smaller trends that break a trend line.
- **Major trend reversal** (p. xviii): needs a break of the trend line **and then** a test of the old extreme. [INTERP] This can be coded and tested.
- **Double top / bottom** (p. xv): price returns to about the same level as a prior swing, which can be 1 to 20+ bars earlier. It is often a flag inside a trend. **Double-top/bottom pullback**: a double top or bottom followed by a deep pullback to a lower high or higher low.
- **Three pushes / wedge** (pp. xxiii–xxiv, xxvi): three swings in the same direction, which trades like a wedge.
  - As a reversal it is counter-trend, so the author prefers a **second signal**.
  - As a with-trend flag (high 3 / low 3), the author enters on the **first signal**.
- **Shrinking stairs** (p. xxii): each push to a new extreme is smaller than the last, a sign of fading momentum. [INTERP] Measurable, as the size of each breakout in ticks.

## Lines and channels
- Trend line, trend channel line, overshoot, undershoot (pp. xx, xxv–xxvi).
- **Micro channel** (pp. xviii–xix): a very tight channel with at most one or two tiny pullbacks.
- **Tight channel** (p. xxiv): pullbacks last only 1–3 bars.
- **Micro trend-line breakout** (p. xix): a trend line drawn across 2–10 bars, a false break through it, then an entry in the trend direction. If that entry fails within a bar or two, a counter-trend trade follows.

## Breakouts and failures
- **Breakout** (p. xiii): price goes beyond a prior level that matters (a swing point, a prior bar, a line).
- **Breakout pullback** (pp. xiii–xiv): a pullback of 1–5 bars soon after a breakout, which the author treats as a setup to rejoin the breakout.
- **Breakout test** (p. xiv): price comes back near the original entry price. It can happen within a bar or two, or 20+ bars later.
- **Failed failure** (pp. xv–xvi): a failed breakout that itself fails, so the original breakout resumes. The author calls it a second signal and more reliable.
- **Five-tick failure** (p. xvi): a move just beyond the signal bar that reverses. This is specific to the E-mini; the gold equivalent has to be scaled by ATR.
- **Trap** (p. xxv): an entry that reverses before reaching a scalper's profit, so traders who entered are stuck. **Trapped out** means the opposite: a trader is scared out of a good trade and then has to chase.
- **Vacuum** (p. xxvi): price is pulled quickly to a "magnet" level because the opposite side waits for it to get there, and then reverses there.
  - [INTERP] This resembles our 17:54 observation on 15 Dec: a fast candle into a level and through it, then a reversal 9 points higher.
  - Testable: a fast approach to a known level, then reversal behaviour.

## Moving average (EMA 20)
- **Moving-average gap bar** (p. xix): a bar that does not touch the EMA. The **first** pullback in a strong trend that produces a gap bar on the far side of the EMA usually leads to a test of the trend's extreme.
  - [INTERP] This can be coded and is a **strong test candidate**.
- **Second moving-average gap bar setup** (p. xxii).
- **20 moving-average gap bars** (p. xxvi): 20+ bars without touching the EMA; the first touch afterwards sets up a test of the extreme.
- **With-trend default** (p. xxvii): if most of the last 10–20 bars are above the EMA, favour buy setups. [INTERP] This is a simple trend filter that can be tested against our 4H break-of-structure rule.

## Other
- **Measuring gap / micro measuring gap** (p. xix): the bars on either side of a strong trend bar do not overlap; the gap points to a measured move.
- **Spike and channel** (p. xxii): a strong breakout followed by a slower channel.
- **Stairs** (p. xxiii); **trending trading ranges** (p. xxvi).
- **Trend from the open** (p. xxv).
- **Climax** (p. xiv): a move that went too far too fast. Most climaxes end in a trading range, not a reversal.
- **Always in** (p. xiii): if you had to hold a position at all times, which side would it be? Usually it takes a spike to give traders confidence.
- **Countertrend scalp** (p. xiv): the author calls it a losing approach for most traders. [INTERP] This agrees with our zone rule that counter-trend zones are targets, not entries.
- **Scalp** (p. xxi): reward smaller than risk needs a win rate above about 70%, which is unrealistic for most traders. The author's guidance is reward ≥ risk.
- **News** (p. xix): the author treats it as noise to ignore.
  - [INTERP] On gold, scheduled US data releases caused the biggest bars we logged (13:30 UK on 15 and 16 Dec), so we will **test** whether excluding news bars changes results, not assume it.
- **Institutions and high-frequency trading** (p. xvii): the author frames price movement as the combined result of large players. We do not treat this as proven from price data alone.

## Candidate rules from the terms alone (to be added to the ranked list in Phase 5)
1. High-2 / low-2 pullback entries in a trend (exact definition).
2. The first moving-average gap-bar pullback in a strong trend, followed by a test of the extreme.
3. Failed breakout, then a failed failure (the second signal).
4. A wedge or three-push flag in the trend direction (first signal) versus a wedge reversal (second signal).
5. A ii / iii breakout-mode entry at the end of a leg.
6. Major trend reversal: a trend-line break, then a test of the extreme.
7. Micro trend-line false breakout, entered in the trend direction.
8. Shrinking stairs as a sign of fading momentum.
9. Vacuum into a magnet level, then reversal; this links to our level research.
