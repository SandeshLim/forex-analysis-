# Part II: Trend lines and channels (chapters 13–17, book pp. 191–274)

Our own words. Tags: [AUTHOR] / [INTERP] / [TEST-CANDIDATE]. New candidates continue from EEE.

**Why this part matters for us:** it is the book's view of *levels*, so it bears directly on our zone method (chapter 17 especially) and gives a geometric frame (channels) for the 4H/1H structure we already use.

## Part II introduction (pp. 191–193; fig PII.1)
- [AUTHOR] Definitions:
  - The **trend line** sits on the pullback side (below lows in a bull trend).
  - The **trend channel line** sits on the far side (above highs in a bull trend).
  - Horizontal channel = trading range (support / resistance).
  - Wedge = a converging sloped channel. Expanding triangle = two diverging channel lines. Contracting triangle = two trend lines.
  - All triangle subtypes "trade the same way".
- [AUTHOR] Trend lines mostly set up **with-trend** trades. Channel lines mostly set up **counter-trend** trades.
- [AUTHOR] Curved lines and bands (MA envelopes etc.) are too subjective. Straight lines are better.
- [AUTHOR] Resistance is as likely to be where institutions **open shorts** as where they take profit on longs (and vice versa for support). [INTERP] This is a useful correction to the "supply/demand = distribution/accumulation" story, but it isn't observable in our data either way.

## Chapter 13: Trend lines (pp. 195–207; figs 13.1–13.7)
1. **Construction** (p. 195). [AUTHOR] Use swing points, a best fit or linear regression, or a parallel of the channel line. Bodies-only lines are common in wedges. Draw, check, erase: don't clutter the chart.
2. **The core rule** (p. 195). [AUTHOR] Trade in the trend's direction on pullbacks to the trend line (undershoots and overshoots included) **until the line breaks**.
   - After a line that held for dozens of bars breaks, the **trend extreme is usually tested** (higher or lower high). The test can lead to continuation, reversal or a range.
   - A break is the **first sign of two-sided trading**.
   - [TEST-CANDIDATE FFF] **Exact:** define a 4H or 1H trend line algorithmically (the last two confirmed pivots in a trend, extended). After a close beyond the line, measure P(the trend extreme is retested within N bars) and P(new extreme vs lower high). This is the same as A (introduction), now with a concrete construction.
3. **Successive lines get flatter** (pp. 196–197). [AUTHOR] Each failed break becomes the anchor of a new, flatter line until opposite-direction lines dominate. That marks the reversal. [INTERP] It describes momentum decay. A slope series of successive lines is a measurable feature (link to D, the strength score).
4. **Repeated tests** (pp. 196, 206; fig 13.7). [AUTHOR] If price tests a line many times in a short span without moving away, it **usually breaks through**. Sometimes the opposite happens: traders give up and the trend accelerates (fig 13.7: about 15 tests, then acceleration into a climax).
   - [TEST-CANDIDATE GGG] Count of touches within X bars of a line (or a horizontal level) → P(break vs acceleration away).
   - **This directly addresses our untested "equal highs / lows" flag and the 15 Dec observation.** The book's majority prediction is a break.
5. **Break strength** (p. 196). [AUTHOR] The bigger and faster the counter-trend break, the more likely a reversal. But there is usually a test of the extreme first.
6. **A gap or large trend bar is a one-bar trend** (p. 196). [AUTHOR] Any sideways bars after it break that steep "line". Usually a flag and continuation; sometimes a failed breakout to fade.
7. **"Most breakouts fail"** (p. 198; fig 13.1). [AUTHOR] Beginners sell strong sell-offs at the bull trend line. Experienced traders **buy at and just below** the line with limits, because the market has to probe a bit beyond to "find information".
   - Most of the time buyers win, but only after a real break and a test of the high.
   - Weigh **reward, risk and probability** together (the "trader's equation").
   - [INTERP] This is the same logic as our sweep-and-reclaim entry.
8. **Monthly trend lines matter too** (fig 13.2). [AUTHOR] Directional certainty is about 50% most of the time and about 60% in a strong trend (p. 199). [INTERP] This is a **realistic ceiling on win rates** for our tests, consistent with chapter 12's "about 40% failure".
9. **Channels built from two pushes** (figs 13.4, 13.6). [AUTHOR] After two pushes, draw a channel line through them, then a parallel through the pullback between them. Buy a reversal at that projected line.
   - If a steep line is tested but never broken, look for another way to draw it. "Maybe the market sees something you don't."
   - [INTERP] That flexibility is a hindsight risk. Any test must fix the construction rule in advance.
10. **Head-and-shoulders right shoulder estimate** (fig 13.5). Minor; skip.
11. **ADR as a magnet** (p. 205). [AUTHOR] When the day's move from the open reaches about one ADR, look for a bounce. [TEST-CANDIDATE HHH] **Easy for gold:** once the intraday move from the day's open reaches 1.0 × ADR, measure the subsequent retracement vs continuation (compare with 0.75 and 1.25 × ADR). This links to our ADR-scaled zone method.

## Chapter 14: Trend channel lines (pp. 209–218; figs 14.1–14.3)
1. **Purpose** (p. 209). [AUTHOR] Fading a trend that has gone too far, too fast. Look for an **overshoot that reverses**, especially the **second** overshoot.
   - [TEST-CANDIDATE III] Channel-line overshoot (close or wick beyond the line by ≥ k × ATR), then a reversal bar → P(two-leg correction). Compare the first vs the second overshoot.
2. **Every channel is a flag in the opposite direction** (p. 209). [AUTHOR]
   - A bull channel is functionally a bear flag: it eventually breaks down, into a reversal or a range.
   - A breakout **above** a bull channel is usually climactic and reverses back into, and often through, the channel. Sometimes it starts a stronger leg.
   - A breakout **below** a falling channel usually fails within about **5 bars**. This repeats Z.
3. **Overshoots and wedges are the same thing** (p. 210). [AUTHOR] Most wedge reversals are triggered by a failed channel-line breakout.
4. **Why wedges form: urgency** (pp. 210–211). [AUTHOR] In a wedge top, the trend line is steeper than the channel line. Bulls buy smaller pullbacks, but the third push fails to reach the steeper projection. Urgency flips to the bears. Expect **at least two legs down** after the wedge turns.
5. **Why overshoots reverse** (pp. 211–213). [AUTHOR]
   - The conventional story is the last shorts capitulating and naive bulls chasing. The author says it's probably **not** the real mechanism in an institutional market.
   - Smart money buys until price gets above the channel line, then takes profit. Reversals happen because institutions' own "gone too far" criteria coincide with what chartists see.
   - **If you keep redrawing channel lines steeper, you are on the wrong side.** Trade with the trend.
6. **Volume** (p. 212). [AUTHOR] Volume is unreliable for decisions but often **huge at key turns, especially bottoms**. Individuals are under 5% of volume at major turns.
   - [TEST-CANDIDATE JJJ] OANDA tick volume at 4H/1H swing lows vs swing highs vs non-swing bars (z-score vs a rolling median). It is descriptive only: tick volume is not traded volume.
   - Our earlier finding: high tick volume was **not** profitable as an entry factor. This tests something different (is it *elevated at turns*?), not whether it can be traded.
7. **Firms lose 30–70% of their trades** (p. 213). [AUTHOR] They keep shorting at the low because their strategy is net profitable. [INTERP] A good mentoring point: a losing trade at the extreme doesn't mean the method was wrong.
8. **The final flag's slope approximates the new trend's slope** (p. 213; fig 14.2). [AUTHOR] "Of limited value." Skip.
9. **Trend lines work best when tested by a third leg** (p. 217; fig 14.3). [AUTHOR] Lines anchored on bars far apart, then touched by bars close together, are weak. Shrinking stairs (each new low smaller than the last) mean fading momentum. This is the same as the 00_terms candidate.

## Chapter 15: Channels (pp. 219–248; figs 15.1–15.8)
1. **Context sets the trade** (p. 220). [AUTHOR]
   - A bull channel in a range: buy only in the lower half; odds fall in the upper half.
   - In a bull trend: buy near the bottom of the channel until selling pressure builds or price nears resistance.
   - A **tight** channel is a strong trend and often a spike on a higher timeframe. A broader channel may follow, with a measured move about the height of the tight channel.
   - In a bear trend, a bull channel is a bear flag: short near the top.
2. **Channel birth** (pp. 220–221). [AUTHOR]
   - You can't draw a channel until a third leg starts (two legs, then a failed reversal).
   - **Channels usually have at least three pushes.** Traders don't look for the break until after the third, especially with an overshoot and a strong reversal bar.
   - [TEST-CANDIDATE KKK] **Three-push rule:** in algorithmically detected channels (swing-based), measure P(the channel ends after push 3) vs push 2 or 4+. This links to Y and wedges.
3. **The vacuum effect** (pp. 221–222, 240). [AUTHOR]
   - Price races to the channel edges because the other side holds back, waiting for the line.
   - Large trend bars into the edge attract late chasers, then reverse as the waiting side enters "at the point of maximum bullishness".
   - [TEST-CANDIDATE LLL] **Bar size into a level:** do bars that reach a predefined level (channel line, or **our zones**) with an unusually large body reverse **more** often than slow approaches?
   - This is a **direct test for our zone method**. It is the opposite of the naive "momentum into a level breaks it" view.
4. **A channel is a sloping trading range** (pp. 222, 226). [AUTHOR] Steep and tight → trade only with the trend. Shallow with 5–10 bar swings → trade both ways. The middle of the channel acts as a magnet.
5. **Beginners: with-trend only** (pp. 222–223). [AUTHOR]
   - In a bull channel the best buy is a **high 2 with a bull signal bar at the EMA, not near the top of the channel**.
   - Don't short until always-in flips: a strong bear spike below the channel and the EMA, follow-through, then a lower high with a bear signal bar.
   - "Don't fall into regression-to-the-mean thinking."
   - [INTERP] This becomes a mentoring rule. It also gives a pre-registered definition of an "always-in flip" for I′.
6. **Channels end at a magnet** (p. 223). [AUTHOR] A measured move, or a higher-timeframe trend or channel line. They usually go **further than expected**, past the first obvious resistances. The trend often ends with a breakout above the channel (the last shorts capitulating). After that, strong bulls only re-buy after **two legs and 10 bars**, often at the **start of the channel**.
   - [TEST-CANDIDATE MMM] After a channel ends (defined break), P(price returns to the channel's starting level within N bars). This links to Y.
7. **Most institutions agree only in spikes** (p. 224). [AUTHOR] That's fewer than 5% of bars. [INTERP] A testable base rate: what share of gold 15m bars fall in "spike phases" (defined as consecutive trend bars with little overlap)?
8. **Scaling into counter-trend positions inside channels** (pp. 224–225). [AUTHOR] Only in the first two-thirds of the day. Later, trade with the trend only. [INTERP] For gold, the equivalent is not scaling against the trend late in the NY session. A mentoring rule.
9. **Most breakouts of a channel fail** (pp. 226–227). [AUTHOR]
   - A failed upside breakout of a bull channel is a buy climax. Expect a re-entry, a poke through the bottom, and a two-legged correction of about 10 bars.
   - If the downside break continues, the target is about the **height of the channel**.
   - A breakout that **doesn't** fail within a few bars usually reaches a measured move (a measuring gap).
   - [TEST-CANDIDATE NNN] **Channel-height measured move:** after a confirmed channel break (close beyond the line + follow-through), P(hitting 1× channel height) vs placebo distances. Pairs with PP.
10. **Re-entry after a breakout tests the opposite side** (pp. 229, 232; fig 15.2). [AUTHOR] When price breaks out and then re-enters, it usually tests the other side, often poking beyond it. "The widest channel is the most certain." When several measured-move targets cluster, a reversal there is more likely (fig 15.2). This links to L (confluence).
    - [TEST-CANDIDATE OOO] **Re-entry rule for ranges:** after a failed breakout of a horizontal range (close back inside), P(reaching the opposite boundary) within N bars.
    - This is very close to our PWH/PWL finding: after a daily close back inside last week's range, 61% reached the midpoint. Extend that to the **opposite boundary** and to intraday ranges.
11. **Compare the breakout bar with the reversal bar** (p. 229). [AUTHOR] A strong reversal relative to the breakout → the breakout likely fails. A weak one → breakout pullback and continuation. If they're equal, the **next bar** decides. This links to T.
12. **First breakout of a tight, prolonged channel fails** (p. 228). [AUTHOR] Then the trend resumes, often to a measured move equal to the failed breakout's height (fig 15.4). When testing a broken bull high: a tight, steep rally with no overlap → the bull trend likely resumes; an overlapping, wedge-shaped, shallower rally → a lower high or a slightly higher high, and a range or reversal. [TEST-CANDIDATE PPP] The quality of the retest rally (overlap, bear bars, slope vs the prior leg) → P(new high that holds vs failure).
13. **The 80% claim** (p. 243; fig 15.7). [AUTHOR] "**About 80% of attempts to break below the bottom of a channel fail**". So experienced traders buy as price breaks below the prior bar or the line, with pullback-sized limits (in fig 15.7 the pullbacks repeated at 5–9 ticks). In a tight bull channel, sell signals look bad because they're really flags.
    - [TEST-CANDIDATE QQQ] **The core channel claim:** in a defined bull channel, a bar breaking below the prior bar's low (or the channel line) → P(a new channel high before X × ATR adverse). Compare with the 80% claim, and also test limit entries at typical pullback depth.
14. **Limit orders in channels** (fig 15.8). [AUTHOR] Bulls buy below the prior bar's low; bears sell above swing highs. Profit-taking limits about 5–6 ticks away create precise tails. [INTERP] These tick-level details are E-mini-specific. The general idea (fade bar extremes inside a channel, in the channel's direction) is captured by QQQ.

## Chapter 16: Micro channels (pp. 249–267; figs 16.1–16.6)
1. **Definition** (p. 249). [AUTHOR] 2 to about 10 bars hugging a trend line, with few or tiny pullbacks. The more bars, the stronger the bodies and the smaller the tails, the more likely the **first pullback fails**.
2. **First breakout of a micro channel** (pp. 250–252). [AUTHOR]
   - It is mostly profit-taking. It usually lasts 1–2 bars, then price trades back above the prior bar: a **high 1** (bull) or low 1 (bear).
   - The more bars in the micro channel, the less likely the break reverses the trend.
   - Context: in a bull trend, buy the failed break. At the top of a range, or as a bear flag below the EMA, expect the failed break to fail (a micro double top / low 2 short).
   - [TEST-CANDIDATE RRR] **Exact:** micro channel = N consecutive bars (N ≥ 4) each with a higher low (bull) and no close below the prior low. First bar breaking the prior low → P(trades back above the breakout bar's high within 2 bars), and the resulting high 1's expectancy. Split by N and by context (trend vs range top vs below the EMA in a downtrend).
3. **Opposite failures → a strong second signal** (p. 253). [AUTHOR] If the high 1 also fails, bears were trapped out and bulls trapped in. The next setup's odds increase. This repeats CC and II.
4. **Don't trade the 1-minute chart** (pp. 253, 262). [AUTHOR] The best setups trigger too fast; losers give you time to get in.
   - [INTERP] This bears on our 1m confirmation step. The author would say the 1m lower high or higher low adds little beyond the 15m signal.
   - **Test it (links to WW and YY):** sweep + 15m reclaim with and without the 1m confirmation.
5. **Micro trend line lasting ~10+ bars is climactic** (p. 253). [AUTHOR] A tradable reversal is likely soon, best taken as the breakout pullback (the second attempt).
6. **Micro trend lines are for with-trend entries only** (pp. 254, 266). [AUTHOR] A bear micro trend line in a bull pullback above the EMA is not a short. Buy where the shorts who took its upside breakout will cover. With-trend micro trend line entries are "high-probability" (fig 16.6).
   - [TEST-CANDIDATE SSS] In a defined strong trend (e.g. 20+ bars on one side of the EMA), the first pullback bar breaking a 2–5 bar micro trend line against the trend → with-trend entry on its reversal. Measure expectancy. This links to GG and BBB.
7. **Low probability can still have a positive trader's equation** (p. 260). [AUTHOR] Example: a 40% chance of a swing but reward several times the risk. [INTERP] Important for our reporting: **report win rate *and* average R**, never win rate alone.
8. **High-volatility days** (p. 264). [AUTHOR] When bars are 2–3× normal, cut size to half or less and widen the stop and target. [INTERP] Our ADR scaling does this automatically.

## Chapter 17: Horizontal lines — swing points and key levels (pp. 269–273; figs 17.1, 17.2)
**This is the chapter closest to our zone method.**
1. **Range days: expect swing-point breakouts to fail** (p. 269). [AUTHOR] Most days are range days or have a lot of range behaviour. Horizontal lines across prior swing highs and lows act as barriers:
   - expect swing-high breakouts to fail into higher-high reversals;
   - expect swing-low breakouts to fail into lower-low reversals.
   - [INTERP] **This is exactly our sweep-and-reclaim rule.** Our own gold data already supports it: touch entries were −27R over 165 trades; sweep-and-reclaim was +17R over 73.
2. **The second higher high or lower low is even more reliable** (pp. 269–270; fig 17.1). [AUTHOR] If the first failure fails (a breakout pullback), price makes a more extreme second high or low. Fading **that** is better, because it is a second signal and the middle of the range acts as a magnet.
   - [TEST-CANDIDATE TTT] **High priority, extends our live method:** at our primary zones, compare the first sweep-and-reclaim vs a second sweep beyond the first sweep's extreme followed by a reclaim. Measure win rate, average R and expectancy. The stop for the second signal goes beyond the second extreme.
3. **Trend days: use levels only for pullbacks** (pp. 269, 272; fig 17.2). [AUTHOR]
   - On a trend day, a level is for a with-trend retest after a breakout (a breakout pullback), not a fade.
   - Fade a swing extreme on a strong trend day **only after a good trend-line break and a strong reversal bar**, and then only as a scalp.
   - [INTERP] This matches our rule that **counter-trend zones are targets only**. The book adds a specific exception (trend-line break + strong reversal bar) that we could test as a refinement.
   - [TEST-CANDIDATE UUU] Breakout-pullback entries at broken levels in the trend's direction (a broken 1H swing becomes support or resistance; enter on a reversal bar at the retest) vs our current sweep-and-reclaim. This is the **flip** logic from our source list, finally tested as an entry rather than just a zone source.
4. **Late-morning counter-trend trap** (p. 273). [AUTHOR] Around 11:30 Pacific (late morning in the E-mini session) there is often a strong counter-trend move that traps traders. The with-trend trade after it often makes a new extreme and lasts into the close.
   - This is the same as R and the chapter 6 note.
   - [INTERP] The gold analogue would be pre-NY or NY lunch. **Untested.** Pre-register the window before testing.

## Part II summary for our project
- **The book supports our zone method where it matters:**
  - fade *failed* breaks of levels, not touches;
  - second signals are better;
  - with the trend, use levels only for retests.
- **It adds three testable refinements:**
  - the second sweep (TTT);
  - large-bar approach into the level → *more* likely to reverse (LLL);
  - the touch-count effect, where repeated tests usually lead to a break (GGG).
- **New base rates to beat:**
  - "80% of channel-bottom breaks fail";
  - "directional certainty about 50–60%";
  - "about 40% of reliable patterns fail".

## New candidates
- FFF. Trend-line break → retest of the extreme (algorithmic lines; refines A).
- GGG. Many touches of a line or level in a short span → break vs acceleration.
- HHH. Intraday move from the open reaching 1 × ADR → retracement.
- III. Channel-line overshoot + reversal: first vs second overshoot.
- JJJ. Tick volume elevated at swing lows vs highs (descriptive only).
- KKK. Channels end after the third push.
- LLL. **Fast, large-bar approach into a level → reversal more likely (zone test).**
- MMM. After a channel ends, return to the channel's start.
- NNN. Channel-height measured move vs placebo.
- OOO. **Failed range breakout → reaching the opposite boundary (extends the PWH/PWL study).**
- PPP. Quality of the retest rally → new high holds vs fails.
- QQQ. **The 80% claim:** a break of the prior bar inside a bull channel → new channel high.
- RRR. Micro-channel first breakout → high 1 / low 1.
- SSS. With-trend micro trend line entries in a strong trend.
- TTT. **First vs second sweep-and-reclaim at our primary zones.**
- UUU. **Breakout-pullback (flip) entries vs sweep-and-reclaim.**
