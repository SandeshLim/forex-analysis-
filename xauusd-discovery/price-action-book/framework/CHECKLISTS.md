# XAUUSD checklists (OANDA:XAUUSD, UK time)

Short versions of `PLAYBOOK.md`. Every line is backed by a test or a measured fact; see the playbook for the numbers.

## Weekly (Sunday, before the 23:00 open)
- [ ] Mark last week's high (PWH), low (PWL) and mid.
- [ ] Last week's close was in the **top / middle / bottom** quarter of its range?
  - Top: expect PWH to be taken this week (~88%).
  - Bottom: expect PWL (~80–85%).
  - Middle: no prior.
- [ ] Expect the break early (about half on Monday, often in Asia). Use it as a target, not an entry.
- [ ] One side per week is the norm. Once one side is taken, don't plan for the other.
- [ ] After a break, wait for the **daily close**. Beyond the level means continuation is more likely (~⅔). Back inside means nothing reliable.
- [ ] Note the 4H trend (last 4H break of structure) and ADR (14 days).

## Before each session (Asia 23:00, NY 13:00)
- [ ] ADR and ATR15 noted; stop distance = **0.15 × ADR**.
- [ ] Zone map drawn. It is a map, not a signal.
- [ ] Which zones are **trend-aligned primary**? Only these can be traded. Counter-trend primary zones are targets or obstacles; secondary zones are pauses.
- [ ] The volatility clock:
  - the day's high or low is most often set 13:00–17:00 or 23:00–02:00;
  - London (08:00–12:00) rarely sets it;
  - in 2026 the NY open's first 2 hours were reversed by the close more often than not.
- [ ] News or holiday? (Not tested: treat it as higher risk.)

## A setup (all must be true)
- [ ] Price **sweeps beyond** a trend-aligned primary zone's far edge.
- [ ] A **15m candle closes back inside**. Enter at that close (no 1m wait, no stop order above the bar).
- [ ] Stop **0.15 × ADR** from entry (fixed). Make sure it's beyond the sweep extreme; skip the trade if the sweep went further than that.
- [ ] Target **2R**. No partials, no breakeven move.
- [ ] Not a second sweep of the same zone.
- [ ] Not a touch entry, and not a pullback to a broken level on its own.
- [ ] NY session (13:00–17:00).
- [ ] Size: minimum or paper. **Not proven profitable:** the best combination was about breakeven in 2024–26 and lost in 2019–23.

## After the session (5 minutes)
- [ ] Log every planned setup in `ZONE_LOG.md`, taken or not: zone, trigger time, entry, stop (ADR fraction), outcome in R after the real spread.
- [ ] Write down what you saw **before** the outcome, separately from what happened.
- [ ] Each 25 logged signals: count wins and losses and total R. After 100, ask for the tests to be re-run on your own forward data.

## Don't use as a reason to enter (tested and failed on gold)
- Measured-move targets.
- Three pushes / wedges.
- Final flags.
- Climax counts.
- Channel-start returns.
- Two-bar reversals.
- Outside / inside / ii bars.
- Reversal-bar quality.
- The strength checklist.
- Follow-through days.
- First-bar breakouts.
- Breakout pullbacks.
- Equal highs/lows.
- Last week's 50% and Fibonacci levels.
- "1 ADR = exhausted".
- Fading PWH/PWL on the first touch.
- Last-hour drift.
