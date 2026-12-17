# Part IV: Common trend patterns (chapters 21–26, book pp. 323–436)

Our own words. Tags: [AUTHOR] / [INTERP] / [TEST-CANDIDATE]. Candidates continue from T111.

**Gold adaptation note (applies to the whole part):** the author's "day" is the E-mini cash session (about 6.5 h, 5m bars) with an opening gap and a first hour. Gold trades almost 24 hours. For tests we will treat **each of our sessions (Asia 00–07, London 08–12, NY 13–17 UK) as a "day"**, and the first 60 minutes of each as its "opening range". Where the author uses "average daily range", we use the average range of that same session over the last 14 sessions (session-ADR), plus true ADR where it's the daily bar that matters. All of this is [INTERP] and must be fixed before any test.

## Part IV introduction (pp. 323–324)
- [AUTHOR] Day-type names don't matter. Recognising one early means trading **only with the trend** and swinging more. Counter-trend trades only after a trend-line break with a good reversal bar, scalped. **No more than 2–3 counter-trend trades a day**; if you're missing with-trend entries, stop counter-trend trading.
- [AUTHOR] **The opening range predicts the day type:**
  - a small opening range → breakout;
  - **about half the recent daily range → breakout, measured move, trending-trading-range day**;
  - a large opening range → spike → spike-and-channel day.
- [TEST-CANDIDATE T112] **Opening-range size → day type, for gold sessions.** Measure the first-hour range / session-ADR in three bands (< 0.3, 0.3–0.6, > 0.6). Outcome: final session range / session-ADR and |close − open| / range. Does a small opening range lead to more range expansion? This is cheap to test and matches the user's session structure. It links to RR and VV.

## Chapter 21: Spike and channel trend (pp. 325–358; figs 21.1–21.10)
1. **Structure** (pp. 325–326). [AUTHOR]
   - A spike (one or more trend bars, urgency, effectively a breakaway gap), usually in the first hour.
   - Then a pullback (1 bar to a couple of dozen).
   - Then a channel (worry, two-sided trading, lasts longer than expected), usually ending at a measured move and often on a **third push**.
   - With-trend breakouts of the channel are rare and usually fail within about 5 bars.
   - The counter-trend breakout (the usual end): don't enter on it; short the lower high.
   - **The market usually corrects to the start of the channel** (a test of the gap), then bounces at least 25% back, often a double-bottom flag with the channel's start.
   - It is the most common trend type and is "present in some form almost every day".
2. **Three outcomes after a spike** (pp. 327–328). [AUTHOR]
   - The trend resumes as a channel (most common).
   - A trading range of 10+ bars forms. Its breakout favours the trend direction, but "**in about a third of cases**" it breaks out against it.
   - Reversal by an opposite spike, then a range while bulls and bears fight over the channel.
   - [TEST-CANDIDATE T113] **Spike → range breakout direction:** after a defined spike (≥ 3 consecutive with-trend bars, total body ≥ k × ATR, little overlap), a range of ≥ 10 bars, then the first close beyond either side. Measure P(the breakout goes the spike's way). The author implies about 2/3. Benchmark against the unconditional range-breakout direction.
3. **Testing the start of the channel within a day or two** (pp. 328–329, 332; figs 21.2, 21.3). [AUTHOR]
   - A channel is the first leg of a future range. Once broken, it usually retraces to its start (the bottom of the gap) and forms a double-bottom or double-top flag there.
   - Mechanism: early counter-trend traders get back to breakeven there.
   - This is the same as Y and MMM. **These three now merge into one high-priority test**: after a 15m/1H spike-and-channel is broken, P(the channel's start is tested within 1–2 sessions).
4. **Measured-move targets** (p. 330). [AUTHOR] Spike height (from the open or low of the first bar to the close or high of the last) projected from the spike's end, or leg 1 = leg 2 (spike = leg 1).
   - **"Most of these targets will fail, especially if the trend is very strong."** Use them to take profit, not to reverse.
   - [INTERP] This matches PP and NNN. The author is honest that targets mostly fail as reversal points. Our test should measure the **hit rate** (does price reach it?) separately from the **reversal rate** at the target.
5. **The 50% zone** (pp. 330–331). [AUTHOR] After a spike, the market overshoots the value area, then forms a range whose middle has about 50/50 directional odds. A trend is just a move from one range to another. [INTERP] This is a coherent model for the YYY test (equidistant odds by regime).
6. **No counter-trend ABC scalps in a tight channel** (p. 331). [AUTHOR] Enter where those scalpers' stops are. This repeats QQQ and SSS.
7. **Don't scale against the trend in the second half of the day** (p. 332). [AUTHOR] This repeats ch 15. A mentoring rule: for gold, no counter-trend scaling late in the NY session.
8. **Consecutive climaxes are a spike-and-channel variant** (pp. 332–333; fig 21.8). [AUTHOR] A second spike instead of a channel → a correction that tests the pause after the first climax, usually two legs and about 10 bars. Rarely a third climax → an even larger reversal. In fig 21.8: a 1-bar pause after the 1st climax, a 3-bar pause after the 2nd, a major reversal after the 3rd. This repeats NN.
9. **Opposite spikes in a mature trend** (pp. 334–336). [AUTHOR]
   - A big bull bar then a big bear bar → a range while the two sides fight.
   - **Counter-trend spikes add up:** the first bear spike in a strong bull (20+ bars above the EMA) almost always gives just a bull flag. More bear spikes in the next 10–20 bars mean a transition. The first pullback to the EMA → a test of the high (higher high, double top or lower high) → possibly the final rally.
   - [TEST-CANDIDATE T114] **Counting counter-trend spikes:** in a defined strong trend, the number of counter-trend spike bars (body ≥ k × ATR, against the trend) in the last 20 bars → P(the trend ends, e.g. 4H/1H BOS against it, within N bars). It's a dose-response test. It links to V (pressure index) and CC.
10. **Breakouts reset the mind-set** (p. 336). [AUTHOR] A failed wedge top that breaks upward starts a stronger trend. These breakouts usually last only 5–10 bars before a two-legged pullback or reversal.
11. **"10-bar, two-legged" is shorthand** (p. 340). [AUTHOR] The author uses it to mean "longer and more complex than a small pullback". [INTERP] This matters for pre-registration: T111 should test "≥ 2 legs *or* ≥ 10 bars", and report both separately.
12. **Gap or open-range rules** (p. 355; fig 21.9). [AUTHOR] If the opening range (first 5–10 bars) is **under 30% of ADR**, the day is in breakout mode. With a large gap, a trend day either way is likely. Large gap-up days often form a small two-legged double bottom first. This repeats T112 and RR.

## Chapter 22: Trending trading range days (pp. 359–381; figs 22.1–22.10)
1. **Features** (pp. 359–360). [AUTHOR]
   - The opening range is **about ⅓ to ½ of recent days' range**. A breakout after 1–2 hours leads to a second range.
   - The pullback usually tests the earlier range, and often re-enters it (stronger if it doesn't).
   - Sometimes it retraces right through and the day becomes a **reversal day**: "**most reversal days begin as trending trading range days**".
   - **They are about twice as common as spike-and-channel days.**
2. **Telling them apart** (pp. 360–361). [AUTHOR]
   - **Spike-and-channel day:** the spike starts early, breaks well beyond yesterday's bars, and has 3+ big bars with small tails. A 1-bar pullback is followed by another spike.
   - **Trending-trading-range day:** the opening range lasts 1–3 hours; the spike is 1–3 smaller bars with tails and overlap, usually still inside yesterday's range; the pullback goes sideways for 5–10 bars or a weak channel follows.
   - [TEST-CANDIDATE T115] **Early breakout quality → day type:** breakout features (number of bars, body/range, overlap, whether it's beyond the prior session's range) → P(the session becomes a strong trend vs a two-range session). This links to T108 (strength score).
3. **Trading it** (pp. 361–362). [AUTHOR]
   - Breakout entries are low probability; prefer breakout pullbacks.
   - The breakout often stops near a **measured move equal to the height of the first range**, then a second range forms.
   - **Don't trail stops below swing lows** (they get hit). Exit on strength near the measured move.
   - Experienced traders fade big trend bars near the measured move, aiming for a test of the breakout gap.
   - If price re-enters the earlier range, it often goes **right through to its other side**. This repeats OOO.
4. **Late reversal** (p. 362). [AUTHOR] These days often reverse through at least one range in the last 1–2 hours.
   - [TEST-CANDIDATE T116] For sessions classified (by a fixed rule at a fixed time) as two-range trending sessions, measure P(retracing into the earlier range in the last ⅓ of the session). For gold NY: the 15:30–17:00 UK window.
5. **Trending swings inside a range** (p. 362; fig 22.8). [AUTHOR] Higher highs and higher lows inside an opening range mean a hidden trend; expect an upside breakout. A pullback that **can't get back below the breakout point** shows bull strength (fig 22.8).
   - [TEST-CANDIDATE T117] Inside a defined early range, the sequence of swing highs and lows (trending vs not) → breakout direction. Also: is a breakout test that holds above the breakout level more likely to continue (a measuring gap)?
6. **Range doubling isn't guaranteed** (p. 363; fig 22.9). [AUTHOR] "**In about a third of cases**" the market breaks one side a little, then the other, giving a quiet range day. Entering on the breakout of a range is a losing strategy, because most attempts to change regime fail.
7. **Late breakout** (p. 363; fig 22.10). [AUTHOR] If the day's range is unusually small near the end (only about 2 days in 12 months finish that small), in **about 90% of cases** the range expands before the close.
   - [TEST-CANDIDATE T118] **Exact percentile rule:** at a fixed time before the session's end, if the session range so far is below the 5th–10th percentile of completed session ranges (12-month lookback), measure P(the range expands by ≥ X before the close), and the direction (prior swing structure / pressure as a predictor).
   - [INTERP] This is mechanically likely to be true (a range can only grow), so the useful test is **by how much** and whether the breakout can be traded after costs.
8. **Retracing targets** (p. 372). [AUTHOR] When a strong move retraces, the first targets are the earlier counter-trend entry points (the lows of failed bear signal bars).
9. **11:30 Pacific is a common reversal time** (p. 372). This repeats R. [INTERP] The gold-session analogue must be fixed before testing.
10. **Directional probability when you sense an imbalance: assume at least 60%** (p. 369). [AUTHOR] This repeats YYY.

## Chapter 23: Trend from the open and small-pullback trends (pp. 383–413; figs 23.1–23.11)
1. **Features** (pp. 383–384). [AUTHOR]
   - One extreme of the day forms in the first few bars.
   - With an opening range **under 25% of ADR**, a double bottom or top may form first. At about 50%, a trending-trading-range day is more likely.
   - **A large gap leads to a trend-from-the-open day about 60/40 in the gap direction.** The larger the gap, the more likely a trend day, and the more likely it follows the gap.
   - These are the strongest trends with the smallest pullbacks. The 20-gap-bar and EMA-gap-bar setups come late.
2. **Small-pullback trend day** (pp. 384–386). [AUTHOR]
   - The opening range is small, then the day trends relentlessly with all pullbacks around **10–30% of ADR**.
   - It happens **once or twice a month**. Trend-from-the-open days happen once or twice a week (fig 23.2); elsewhere the author puts them at **about 20% of days**.
   - **About two-thirds** of small-pullback days have a larger pullback after 11:00 Pacific, about **1.5–2× the largest earlier pullback**. It's often announced by 1–2 large with-trend bars (exhaustion), then the trend resumes into the close.
   - Experienced traders rate these swing setups at 70%+, though they look like 50% or less.
   - Many counter-trend bars and 2–3 bar counter-spikes trap beginners.
   - **Don't move stops to breakeven too early.** In tight channels price usually comes back to the entry within 5–10 bars. Trail below swing lows only after a new high.
   - Limit buys at about 60–90% of the largest pullback so far, measured below the high (e.g. the largest pullback was 8 ticks → buy 5–7 ticks below the high).
   - [TEST-CANDIDATE T119] **Pullback-ratio rule:** in sessions classified as small-pullback trends at a fixed cut (all pullbacks since the trend began below 0.3 × session-ADR), measure P(a later pullback of 1.5–2× the largest earlier one) and P(the trend resumes after it to a new session extreme). This also gives a **concrete exit and re-entry rule** for trend sessions.
3. **The first bar and the day's extreme** (p. 384). [AUTHOR]
   - The day's high or low forms within the **first 5 bars on about 50% of days**, and within the opening range (which can last a couple of hours) on about **90%**.
   - With a big gap and a strong first trend bar, the first bar is the day's extreme **50%+** of the time.
   - Yet only about 20% of days are trend-from-the-open days, so trading the breakout of the first bar is low probability. **Reversals are more common in the first hour.**
   - [TEST-CANDIDATE T120] **This extends DDD with exact numbers:** for each gold session, measure P(the session's high or low is set within the first 5 / 12 / 24 five-minute bars). Compare with the author's ~50% and ~90%, and with a random-walk null (the arcsine law puts extremes near the ends, so a **null model is essential**).
4. **Reports** (p. 386). [AUTHOR] Computers have the edge at the moment of a report. Don't enter on the release; wait 1–2 bars for the always-in direction or a strong reversal. [INTERP] For gold: US data at 13:30 UK. This repeats the WW logic (wait for the close). It's a **mentoring rule**, and we can also test entry delays after 13:30 releases (T121).
   - [TEST-CANDIDATE T121] On US 13:30 UK release days, compare entering in the direction of the first 5m bar's close vs the second bar's close vs the first 15m close. Measure expectancy over 30–60 minutes.
5. **About 40% of the best patterns fail** (pp. 386, 405, 428). [AUTHOR] Repeated three times in this chapter. If a spike doesn't pause by bar 3 or 4, it may be overdone, and a reversal is more likely.
6. **Three outcomes after an opening spike** (p. 387). [AUTHOR] An exhaustive climax and final-flag reversal; or a tight range for hours, then trend resumption; or (most common, when the spike isn't exhaustive) a channel → spike-and-channel day.
7. **The first pullback after a strong first leg** (p. 387). [AUTHOR] It exploits the tendency for strong moves to test the extreme (two legs). "The first trend line break has a very good chance of being followed by another trend leg" (fig 23.4). This repeats VVV and T111.
8. **The first-bar trade on gap days** (p. 389; figs 23.6, 23.7). [AUTHOR] If there's a real gap and the first bar is a strong trend bar, trading its breakout either way is usually good. If stopped out on the next bar, consider reversing. Without a gap it's still OK, but weaker.
   - [TEST-CANDIDATE T122] **Gold analogue:** the first 15m bar of London (08:00) and of NY (13:00 or 14:30). If the bar is a strong trend bar (body ≥ 0.6 × range, range ≥ k × ATR), enter on its breakout in either direction. Measure expectancy, plus the "reverse if stopped on the next bar" variant. Condition on any gap from the prior session close (weak for gold).
9. **A money stop in strong trends** (p. 408). [AUTHOR] When bars are small and sideways, price-action stops below prior bars get hit too often; a fixed initial stop (e.g. about ⅙ of ADR) is better. This links to YYY and T106.
10. **A sharp counter-move 11:00–12:00 Pacific on trend days** (p. 410). This repeats R and T116. Also: don't short before a report bar closes (fig 23.10).
11. **A wedge corrected sideways rather than down means the trend is very strong** (p. 409). This repeats the ch 13 idea that corrections go sideways in strong trends.

## Chapter 24: Reversal day (pp. 415–421; figs 24.1–24.3)
- [AUTHOR] The day trends one way, then the other into the close. Most start as trending-trading-range days. **A strong reversal in the last couple of hours usually has follow-through the next day and often for several days.**
- [AUTHOR] Some of the strongest trends start mid-session or late. In a runaway breakout, enter quickly even if it looks climactic.
- [AUTHOR] A pullback that **starts with a strong counter-trend spike** may grow into an opposite channel and a reversal day. If you see it early, trade only in the new direction.
- [AUTHOR] **"If you keep taking scalps in one direction and lose every time, the market is trending the other way"** (fig 24.1). A mentoring rule.
- [AUTHOR] If the opening range is above about 30% of the average range, it isn't a good breakout-mode setup, so a relentless trend is less likely (p. 418).
- [AUTHOR] After a large wedge bottom, the correction usually lasts at least **about a third of the bars in the wedge** and tests the wedge's top (p. 420).
  - [TEST-CANDIDATE T123] Correction duration vs pattern duration: after a defined wedge or three-push pattern ends, measure the correction length (bars) relative to the pattern length, and P(the start of the pattern is tested). This links to KKK and MMM.
- [TEST-CANDIDATE T124] **Late-reversal follow-through, for gold:** sessions or days where the last ⅓ moves against the first ⅔ by ≥ X × ADR and closes near the new extreme → next-session / next-day direction. This links to XXX (follow-through days).

## Chapter 25: Trend resumption day (pp. 423–430; figs 25.1–25.4)
- [AUTHOR] Features:
  - a strong trend in the first hour, then a range lasting hours (often very tight), then **the trend resumes in the last 1–2 hours**;
  - **the second leg is often about the same size as the first**;
  - there is often a late false breakout *against* the trend first (a trap), especially from unusually tight ranges;
  - "the best forms only a couple of times a month".
- [AUTHOR] Mechanism: both sides scale in during the range until they hit their maximum size. After the breakout the losing side can't add any more, so price accelerates.
- [AUTHOR] The middle can instead be a weak three-push counter-trend channel (a wedge or head-and-shoulders flag) that traps traders out.
- [AUTHOR] Trend resumption can take several days (an ABC on the 60m chart).
- [AUTHOR] There is always about a 40% chance of the opposite (fig 25.2): a tight range after a sell-off ended in a reversal up. Clues: a strong rally on the open, and the open sitting in the middle of the day's range.
- [TEST-CANDIDATE T125] **Trend resumption, for gold (exact):**
  - a strong first-hour move in a session (≥ 0.5 × session-ADR, close in the top or bottom 25% of the hour's range);
  - then a range of ≥ 2 hours whose height is ≤ 0.4 × the first move;
  - **outcome:** breakout direction (with the first move or against it), and second-leg size relative to the first leg (~1.0×?).
  - Also test the "**false breakout against the trend first**" claim.
  - Natural gold test: London morning trend → midday range → NY.
  - [INTERP] This maps onto **the user's own session structure** (London trend, 12–13 lull, NY resumption). It is a high-value candidate for the prediction framework.

## Chapter 26: Stairs — broad channel trend (pp. 431–436; figs 26.1–26.3)
- [AUTHOR] Features:
  - a trending-trading-range variant with **at least three ranges** or swings, broad swings but trending highs and lows;
  - each breakout is followed by a pullback that returns past the breakout point (overlap), but stays short of the last swing extreme;
  - trade both ways, but swing the with-trend trades.
- [AUTHOR] **Shrinking stairs:** each breakout smaller than the last → fading momentum, often a two-legged reversal and a trend-line break. Many three-push reversals are failed shrinking stairs. Stairs late in the day are often a flag in the higher-timeframe trend, with a breakout the next day.
- [AUTHOR] If a stair accelerates out of the channel with the trend and doesn't reverse, it usually continues about one channel height (a measured move, "Andrews pitchfork"). Failed wedge tops → acceleration up (fig 26.2, EUR/USD).
- [AUTHOR] **Fade by typical swing size:** in stairs, limit buys at about 70–100% of the previous breakout's extension beyond the last swing; take profit at about the size of the previous pullback. Also fade the close of each strong trend bar that breaks beyond the prior stair, for a scalp. Beginners should use stop entries instead.
- [TEST-CANDIDATE T126] **Stairs fade rule:** in a defined broad channel (≥ 3 overlapping trending swings), place limit entries against each new breakout at k × (the prior breakout's overshoot), with the target at the prior pullback size. Measure expectancy.
- [TEST-CANDIDATE T127] **Shrinking stairs (exact):** three successive swing extensions with e3 < e2 < e1 → P(a trend-line break / counter-trend BOS within N bars) vs non-shrinking sequences. This replaces the "shrinking stairs" item from 00_terms with a concrete definition.

## Part IV summary for our project
- **Most valuable for the user's gold sessions:**
  - **T125 trend resumption** (London trend → lull → NY), which fits the user's existing session view;
  - **T112 opening-range size → session type**;
  - **T120 first-bars-extreme probability with a random-walk null**;
  - T119 small-pullback sessions and the "1.5–2× pullback";
  - T122 first-bar breakout of a session.
- **Author's base rates to check:**
  - trend-from-the-open about 20% of days;
  - extremes in the first 5 bars about 50%, in the opening range about 90%;
  - gap trend days about 60/40 with the gap;
  - about ⅓ of spike ranges break the opposite way;
  - about ⅓ of half-ADR opening ranges become quiet range days;
  - about 90% of very small late ranges expand;
  - about 40% failure "for the best patterns".
- **The day types themselves** (spike & channel, trending trading range, trend from the open, small pullback, reversal, trend resumption, stairs) become the **regime vocabulary** for the prediction framework (Phase 10). We need one pre-registered, rule-based classifier (I / I′ / T108 / T112) that labels each gold session by the end, then we check how early it can be predicted.
- **Mentoring rules:**
  - at most 2–3 counter-trend trades a day;
  - if you keep losing in one direction, the market is trending the other way;
  - don't enter on a data release;
  - don't move stops to breakeven too early in tight trend channels;
  - don't give up on a quiet midday (trend resumption).

## New candidates
T112–T127 (see above).
