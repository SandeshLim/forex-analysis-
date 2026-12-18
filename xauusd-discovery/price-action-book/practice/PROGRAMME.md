# XAUUSD training programme (Bar Replay), version 1, 18 Dec 2026

**Built on:** `../framework/PLAYBOOK.md` and `../framework/CHECKLISTS.md`. Every drill trains something our tests support. Nothing here trains a pattern that failed testing.

**Answers:** `ANSWERS.md`. Don't open it until you've written your own answer for a drill.

**Chart:** OANDA:XAUUSD, UK time, your usual layout. Your session indicator stays on.

## How to run a Bar Replay drill
1. On TradingView, click **Bar Replay** (the rewind icon on the top toolbar), then **Select date**, and click the date and time given in the drill.
2. Set the chart to the drill's timeframe. Replay hides everything after the chosen point.
3. **Write your answer first** (in a notebook or a copy of the drill sheet). Only then press **Play** or **step forward** (Shift+→ steps one bar).
4. Score yourself with `ANSWERS.md`.
5. Exit replay (the × on the replay bar) when you're done.

**The rule that matters most:** decide *before* you step forward. A drill answered after seeing the next bars teaches hindsight, which is the opposite of the skill.

---

## Level 1: reading the context (week 1–2, about 20 minutes a day)
**Goal:** know where the week and the day are likely to make their extremes, without predicting direction.

### Drill 1A: the weekly prior (12 weeks)
For each week below, replay to **Friday 21:45 UK of the previous week** on the 1H chart, then:
1. Mark PWH, PWL and the mid.
2. Work out the close position: (close − low) / (high − low).
3. Write your prediction: will PWH or PWL be taken next week, or neither? Name the day you expect it.
4. Step forward through the week and record what happened.

| # | Week starting (Monday) |
|---|---|
| 1 | 9 Feb 2026 |
| 2 | 2 Mar 2026 |
| 3 | 23 Mar 2026 |
| 4 | 20 Apr 2026 |
| 5 | 18 May 2026 |
| 6 | 8 Jun 2026 |
| 7 | 6 Jul 2026 |
| 8 | 24 Aug 2026 |
| 9 | 21 Sep 2026 |
| 10 | 12 Oct 2026 |
| 11 | 2 Nov 2026 |
| 12 | 23 Nov 2026 |

**Pass:** you calculate the close position correctly for all 12, and you predict *the side* from it (the prior), not from how the chart "looks". The prior is right about 80–88% of the time over many years. In these 12 weeks it was right 9 times out of 12, which is a reminder that "usually" still leaves plenty of misses.

### Drill 1B: the volatility clock (10 days)
Pick any 10 weekdays from 2026. For each, replay to **22:45 UK the evening before** on the 15m chart.
1. Write down the hour you expect the day's **high** and the hour you expect its **low**, using the clock:
   - 23:00–02:00 (the day open and early Asia);
   - 13:00–17:00 (NY);
   - London rarely.
2. Play the day to 22:00 UK and note where the extremes actually formed.

**Pass:** over 10 days, at least 13 of your 20 calls fall in the right block (23–02, 08–12, 13–17 or other). Our data: about 54% of extreme-hours fall in NY, 56% in 23:00–02:00 (they overlap because a day has two extremes), and only 17% in London.

### Drill 1C: describe, don't predict (5 sessions)
Replay any NY session to 13:00 on 15m and step to 17:00 one bar at a time. At each new bar, describe it in one line using the book's vocabulary: trend bar or doji; inside or outside; spike or channel; breakout or pullback.
- **Don't predict the next bar.**
- This builds the vocabulary from the book, which is still a good *language*, without its probabilities, which didn't hold on gold.

---

## Level 2: the setup, exactly as tested (week 3–4, about 30 minutes a day)
**Goal:** spot the one setup we tested, and apply its rules mechanically:
- a trend-aligned primary zone;
- a sweep;
- a 15m close back inside;
- entry at that close;
- a stop 0.15 × ADR from entry;
- a 2R target, or exit 8 hours after entry if neither is hit;
- NY only.

### Drill 2A: zone map before NY (5 sessions)
Replay to **12:45 UK** on any 5 weekdays. Draw the zone map with the method in `../../ZONE_METHOD.md`, and write the 4H trend (the last 4H break of structure). Then list only the zones you're *allowed* to trade: primary, and in the direction of the trend.

**Pass:** the trend direction is correct, and you didn't mark any counter-trend zone as tradeable.

### Drill 2B: the 12 NY setups (2026, real signals from our test)
For each date, replay to **13:00 UK** on 15m and step forward one bar at a time until 17:00.

When you see a sweep beyond a trend-aligned primary zone followed by a 15m close back inside, **stop and write down**:
- direction;
- entry (that close);
- stop (entry ∓ 0.15 × ADR);
- target (2R).

Then play on and record what happened.

| # | Date | ADR to use |
|---|---|---|
| 1 | Thu 19 Feb 2026 | 246 |
| 2 | Mon 9 Mar 2026 | 140 |
| 3 | Mon 30 Mar 2026 | 183 |
| 4 | Tue 14 Apr 2026 | 150 |
| 5 | Tue 5 May 2026 | 100 |
| 6 | Fri 12 Jun 2026 | 116 |
| 7 | Wed 8 Jul 2026 | 105 |
| 8 | Tue 28 Jul 2026 | 83 |
| 9 | Thu 13 Aug 2026 | 91 |
| 10 | Fri 18 Sep 2026 | 105 |
| 11 | Tue 20 Oct 2026 | 70 |
| 12 | Tue 17 Nov 2026 | 95 |

**Scoring:**
- 1 point for finding the signal bar (within one bar).
- 1 point for the correct direction.
- 1 point for entry, stop and target within 1 point of the answer key.

**Pass:** at least 30 out of 36.

**What to notice:**
- None of these 12 reached its 2R target. Two closed in profit at the 8-hour time exit; the rest lost.
- The 12 were picked evenly through the year, not chosen for results. They came out worse than the full set: over all 137 such signals in 2026, the rule won 42% of the time and averaged +0.04R, about breakeven.
- The drill trains *execution*, not confidence.

### Drill 2C: the "don't" drill (5 sessions)
Replay 5 NY sessions. Each time you feel pulled into one of the patterns below, write down the time and the pattern, **and don't take it**:
- a measured-move target;
- a third push;
- a final flag;
- a retest of a broken level;
- a two-bar reversal;
- a fade of last week's high or low.

Count them. This builds the habit of passing on setups that tested no better than chance on gold.

---

## Level 3: forward practice (week 5 onward)
**Goal:** collect your own clean data. No backtest here showed a profitable rule, so your own forward record is the only way to find one.

1. **Each NY session, live or in replay of a date you haven't seen:**
   - use the checklist (`../framework/CHECKLISTS.md`);
   - paper-trade or use minimum size only;
   - log **every** valid setup in `../../ZONE_LOG.md`, taken or not, with the fields in the playbook (section 6).
2. **Weekly review (Sunday, 20 minutes):**
   - total R;
   - win rate;
   - rule breaks (count them separately; a rule break is a mistake even when it wins);
   - any setup you took that the checklist didn't allow.
3. **Every 25 logged setups:** compare with the backtest. Expect roughly breakeven, with long losing runs: in testing, the longest runs were 8–16 losses in a row. Being below that suggests an execution problem; being above it may be luck.
4. **After 100 logged setups:** ask for the same statistical tests to be run on your log. Only a positive result on your own forward data would justify trading real size.

## Progress tracker
| Level | Drill | Done | Score |
|---|---|---|---|
| 1 | 1A weekly prior (12) | | /12 |
| 1 | 1B volatility clock (10 days) | | /20 |
| 1 | 1C describe, don't predict (5) | | — |
| 2 | 2A zone map (5) | | /5 |
| 2 | 2B the 12 setups | | /36 |
| 2 | 2C the "don't" drill (5) | | count: |
| 3 | Forward log | | n = |
