# OANDA:XAUUSD playbook: what the evidence supports (18 Dec 2026)

This playbook is built only on what our tests showed. That is about 50 hypotheses from Al Brooks' *Trading Price Action: Trends* (Batches 1–8), plus our own studies on zones, PWH/PWL, session levels, Fibonacci levels and failed retests.

Each rule carries a tag:
- **[TESTED]** held in out-of-sample data (file linked).
- **[CONSISTENT]** pointed the same way in every split but was not statistically confirmed.
- **[DESCRIPTIVE]** a measured fact about gold, not a trading signal.
- **[REJECTED]** tested and failed. Don't use it.

> **The headline.** On gold intraday (15m–4H), no directional price-action rule we tested beats chance after a fair comparison. This covers our zone method and about 50 of the book's claims. What *is* predictable is **when** gold moves, **how far** it usually goes, and **which side of last week** tends to be taken. Use those to plan and to size risk, not as entry signals.

---

## 1. What can and can't be predicted

| You can estimate | Evidence | You can't (yet) predict |
|---|---|---|
| **When the day's high or low forms.** NY 13:00–17:00 UK holds about 54% of daily extreme-hours; the day open and early Asia (23:00–02:00) about 56%; London 08:00–12:00 only about 17% | [DESCRIPTIVE] `../tests/batch4c_timing_report.md` | Whether the next move from a zone, level or pattern is up or down |
| **Which side of last week gets taken.** A week closing in its top quarter took PWH the next week 88% of the time (26 years of daily data); a bottom-quarter close took PWL 80–85%. Usually only one side is taken (the other side the same week: 4–15%). About half of the breaks happen on Monday | [DESCRIPTIVE] `../../prev_week_high_low_study_2026-12-12.md`, `../../pwhl_phase2_report.md` | Whether that touch is tradeable. The target is usually only about 0.25 ADR from the week open |
| **That London sets its own session extreme early** (72–77% within its first hour). This is because London's biggest candles come first, not because of a reversal tendency | [DESCRIPTIVE] batch 4c | Whether London's early extreme holds for the day (usually it doesn't) |
| **How far is "normal".** Plan targets and stops in ADR fractions. Fixed points mislead across price regimes | [TESTED] batch 1 (costs swamp small stops) | — |
| **How big NY usually is.** The NY session averaged 0.54 × ADR in 2026 (0.65 in 2024–25). It covered ≥ 0.3 ADR (what a 2R target needs) on 90–96% of days. **Monday's NY is the smallest and Friday's the biggest** in every period. The best size forecast is simply "about as big as the last 20 NY sessions" | [DESCRIPTIVE] `../tests/phase9_range_report.md` | A sharper size forecast: the morning-information model failed out of sample |

---

## 2. Weekly plan (Sunday or before the Asia open)
1. **Mark PWH, PWL and the mid, and note last week's close position** (top, middle or bottom quarter of the range).
2. **Set the week's prior:**
   - A top-quarter close → expect PWH to be taken (about 88%).
   - A bottom-quarter close → expect PWL to be taken (about 80–85%).
   - A middle close → no prior.
   - **Treat it as a target/context, not an entry.** Phase 8 found that filtering zone trades by it adds nothing. Buying the week open for PWH is roughly what gold's upward drift earned; it isn't a separate edge.
3. **Expect it early:** about half of PWH/PWL breaks happen on Monday, often at the Sunday open or in Asia.
4. **After a break, wait for the daily close:**
   - A close beyond the level was followed by continuation about two-thirds of the time [DESCRIPTIVE].
   - A close back inside sent price to last week's mid in about 61% of PWL cases. **But that is mostly geometry:** a random walk does about the same (batch 2, M09c). Don't trade it as a reversal signal.
5. **Don't fade PWH/PWL on the first touch.** They are not special barriers [REJECTED as fade levels].

## 3. Session plan (before Asia, before NY)
1. **Note ADR (14 days) and ATR15.** Size everything in ADR fractions.
2. **Draw the zone map** (`../../ZONE_METHOD.md`). **Zones are a map of where liquidity sits, not an edge** [TESTED, batch 1]. A zone's first touch reacted no more often than a nearby random band (41.2% vs 40.5%).
3. **Know the volatility clock:**

   | UK time | What to expect |
   |---|---|
   | 23:00–02:00 | The day open and early Asia: a common place for the day's high or low |
   | 08:00–09:00 | London sets *its own* extreme early, but rarely the day's |
   | 13:00–17:00 | **The busiest block for the day's extremes.** The 2026 NY open was reversed by the close more often than it continued (42% continuation) [DESCRIPTIVE, batch 7; 51% in 2024–25, so not a rule] |
   | 21:00–22:00 | No useful drift with the daily trend [REJECTED, batch 8 M20] |

4. **You avoid London; keep doing so.** The evidence gives no reason to trade it: London-session zone signals were +0.01 R in 2026.

## 4. If you take a trade: entry and risk rules that survived testing
The zone signal itself is **not profitable** under realistic costs:
- 2026: +0.03 R;
- 2023–24: −0.29 R;
- 2019–21: −0.25 R.
- With all three supported pieces combined (0.15-ADR stop + NY only + weekly prior): **+0.04 R in 2026, +0.06 R in 2024–25, −0.17 R in 2019–23** (Phase 8). The combination is better than the base every year, but still not profitable.

So the rules below only make the *mechanics* less bad. **Trade minimum size or paper-trade, and keep the forward log in section 6.**

| Rule | Status | Evidence |
|---|---|---|
| Trade only **trend-aligned primary** zones. Counter-trend primary zones lost (−0.21 R) | [TESTED] batch 1 | It beat random trend entries in all three splits (+0.20 to +0.30 R better), but it is still not profitable |
| **No touch entries.** Touch entries lost −27R over 165 trades | [TESTED] earlier zone study | `../../ZONE_METHOD.md` |
| **Entry: the close of the 15m reclaim bar.** It beat the 1m-confirmed entry in every split (+0.29 / +0.07 / +0.17 R) | [CONSISTENT] batch 1 Z3 | The 1m step hasn't earned its place |
| **Don't use the book's stop entry beyond the reclaim bar.** It was worse in every split (−0.29 to −0.50 R) | [TESTED] batch 1 Z1 | |
| **Never put the stop at the 1m higher low / lower high** (worse in every split, −0.26 to −0.38 R) | [TESTED] batch 1 Z2 | |
| **Stop: a fixed 0.15 × ADR from entry** (instead of the tight sweep-extreme stop). It beat the sweep stop in 2026, 2024–25 and every holdout year 2019–23 (+0.04 / +0.20 / +0.15 R) | [TESTED] Phase 8 (`../tests/phase8_combo_report.md`) | The one rule change with consistent support. Part of the gain is that the spread becomes a smaller share of risk |
| **Target 2R, no partials, no move to breakeven.** No exit variant beat it consistently; half at 1R + breakeven was never better | [TESTED] batch 1 Z9 | |
| **Don't treat a second sweep as a better setup.** It was worse in every split (−0.08 to −0.15 R) | [TESTED] batch 1 Z4 | |
| Costs: assume 0.6 points round trip (0.8 in Asia). At double costs the 2026 result turns negative | [TESTED] batch 1 | Check your broker's real spreads |

## 5. Things the book teaches that did NOT hold on gold (don't use them as reasons to enter)
Full list with numbers: `../REJECTED_HYPOTHESES.md`.

- **Trend and momentum claims:**
  - "80% of reversal attempts in strong trends fail" — gold gave the chance rate.
  - Spikes give about 60% follow-through — gold gave 48–52%.
  - Corrections have two legs.
  - Follow-through days.
  - Small-pullback trend days resume.
  - The strength checklist predicts the rest of the day (unstable by year).
- **Pattern claims:**
  - Measured-move targets.
  - Three pushes / wedges, and shrinking stairs.
  - Final flags.
  - Climax counts.
  - Channels returning to their start.
  - The 20-gap-bar setup.
  - First-bar breakouts.
- **Bar claims:**
  - Two-bar reversals.
  - Outside bars.
  - Inside-bar colour.
  - ii breakouts.
  - Reversal-bar quality.
  - The shaved-close bar passed but is far too small to trade (≈ +0.01).
- **Level claims:**
  - Breakout pullbacks to broken levels (slightly *worse* than chance).
  - The first retest after a 4H break of structure.
  - Equal highs/lows.
  - "1 ADR = exhausted".
  - Last week's 50% and other Fibonacci levels.
  - Failed-retest entries.

The book is still useful as a **vocabulary** for describing what price is doing. It isn't a set of probabilities that carry over to gold.

## 6. How to find an edge from here: forward log
Nothing above is a proven edge, so the only honest path is to collect clean forward data. For every planned setup (taken or not), log these fields in `../../ZONE_LOG.md`:

| Field | Example |
|---|---|
| Date and session, cut time | 2026-12-18 NY, 13:00 |
| ADR, ATR15, trend (4H BOS) | 92, 6.1, up |
| Week prior (last week's close quarter) | top |
| Zone (rank, side, core) | primary buy 4312–4316 |
| Trigger | sweep + 15m reclaim (Y/N), time |
| Entry, stop, stop as ADR fraction, target | 4318 / 4302.4 (0.15 × ADR 104) / 4349.2 (2R) |
| Outcome in R after real spread | +2 / −1 / skipped |
| Notes: what you saw *before* the outcome | |

After 100+ logged signals, the same tests can be re-run on your own forward data. That is the only result that would justify real size.

---
**Sources:** `../tests/batch1_zone_entry_report.md` … `../tests/batch8_late_report.md`, `../REJECTED_HYPOTHESES.md`, `../../prev_week_high_low_study_2026-12-12.md`, `../../pwhl_phase2_report.md`, `../../pwh50_report.md`, `../../session_levels_study_2026-12-05.md`, `../../failed_retest_backtest_2026-12-05.md`, `../../ZONE_METHOD.md`.
