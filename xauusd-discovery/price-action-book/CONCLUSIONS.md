# Conclusions: Al Brooks' *Trading Price Action: Trends* tested on OANDA:XAUUSD

**Final report, 19 Dec 2026.** This is the study's closing summary. The detailed numbers are in `tests/*_report.md` and the full list is `REJECTED_HYPOTHESES.md`.

## 1. What was done
- **Read the whole book** (all chapters, the introduction, glossary and back matter). It was turned into about 40 merged, testable hypotheses, with chapter and page references (`notes/`, `SYNTHESIS.md`).
- **Tested every hypothesis that can be measured from price data:** **about 60 separate tests** across 9 book batches, plus 2 extra phases (combining the pieces, and forecasting session size).
- **Applied the same safeguards every time:**
  1. **Rules written down and committed before looking at results.** Nothing was tuned afterwards.
  2. **A check on random price data first.** That check caught **six** design flaws that would have produced false "edges", and all were fixed before real data was used.
  3. **Comparison with what random movement gives from the same point.** Not "did it win 60%?" but "did it win more than chance?"
  4. **Three separate periods:**
     - 2026 (discovery);
     - 2024–25 (validation);
     - 2019 and 2021–23 (holdout), kept untouched until the end.

     A claim had to point the book's way in all three, and be statistically significant after correcting for the number of tests.
  5. **Costs** of 0.6 points per round trip (0.8 in Asia) wherever trades were simulated.

## 2. The answer
> **None of the book's directional claims gives a reliable edge on gold.** Across about 60 tests, the book's predictions came true about as often as random movement would make them come true. Several looked convincing in one period and reversed in another.

- **Only one claim passed the full test:** a trend bar that closes on its extreme, in a strong trend, is followed by continuation. But it was only about 1 percentage point better than chance outside 2024–25, which is far too small to beat the spread.
- **Several came out *worse*, not just neutral:**
  - joining late momentum, and fading a trend after a trend-line break and a reversal bar, both did worse than chance in two of three periods;
  - breakout pullbacks to broken levels were slightly below chance in all three;
  - stop entries beyond the signal bar, tight 1m stops and second sweeps did worse than the simpler alternative in every period.
- **What *is* predictable on gold** is timing and size, not direction (section 4).

## 3. Every tested claim, by theme
| Book theme | Claims tested | Result on gold |
|---|---|---|
| **Trend strength and reversals** (Part I) | 80% of reversal attempts in strong trends fail (M01a); 80% of tight-range breakouts fail (M01b); spikes follow through 60% (M02); corrections have two legs (M03); second entries beat first (M05) | All rejected. Reversal attempts failed at the chance rate (30–41%); spikes followed through 48–52% |
| **Signal bars** (ch 1–5, 8) | Two-bar reversals (B1); outside bars (B2); inside-bar colour (B3); ii breakouts (B4); micro equal highs/lows (B5); shaved bars (B6); reversal-bar quality (B7); strong vs weak signal bars (M13a) | B6 passed but is far too small to trade (≈ +0.01). The rest are not supported, and several flip sign between periods |
| **Momentum entries** (ch 6, 11, 16, 18) | Join after 3 trend bars (M06a); enter at a spike-bar close (M06c); first-bar breakouts (M18); follow-through days (M19) | Not supported. Late momentum entries were *worse* than chance in two of three periods |
| **Targets and patterns** (ch 6, 14, 15, 21–24) | Measured moves (M08a–b); three pushes / wedges / shrinking stairs (B8a–c); final flags (M10); climax counts (M04a–b); return to the channel start (M07); 20-gap-bar test (M11) | All not supported. Measured-move targets and channel starts are no more likely to be reached than any other level at the same distance |
| **Levels and breakouts** (ch 17, 18, 22) | Failed breaks of the prior day, Asia or week go to the middle (M09); equal highs/lows (Z6); first retest after a break of structure (Z8); breakout pullbacks (Z7); "1 ADR = exhausted" (M21) | All rejected. The earlier "61% to the mid" was geometry that random paths reproduce |
| **Session and day structure** (ch 18–26) | Session extremes in the first hour (M15); opening-range size (M14); strength checklist (M12); quiet starts → trends (M13c); biggest bar counter-trend (M13b); small-pullback days (M17); small late range expands (M22); late-session counter-move; last-hour drift (M20); London → lull → NY (M16) | Not supported as predictions. M15 is true **as a description** of when volatility arrives, not as a reversal signal. M16 was too rare to test |
| **Entries and management** (ch 8, 10, 16, 17, 21) | Stop entry vs close entry (Z1); 1m swing stop (Z2); second sweep (Z4); exits (Z9); fade only after a trend-line break and a reversal bar (Z10); wait after news releases (T121) | Stop entries, the 1m stop and second sweeps were worse in every period. Exits: none beat a plain 2R. Waiting after news made no difference |
| **Combinations** (Phase 8) | Zone signal + 0.15-ADR stop + NY only + weekly prior | Better than the base every year (+0.19R in the holdout), but **not profitable**: +0.04 / +0.06 / −0.17R |

## 4. What *did* hold up (use these)
These are measured facts or rule changes that held in every period. None of them predicts direction.

| Finding | Evidence |
|---|---|
| **When gold moves.** The day's high and low cluster at 23:00–02:00 (about 56% of daily extreme-hours) and 13:00–17:00 NY (about 54%). London 08:00–12:00 holds only about 17%. London's *own* extreme usually comes in its first hour, because its biggest candles come first | `tests/batch4c_timing_report.md` |
| **Which side of last week breaks.** A top-quarter weekly close → last week's high is taken about 88% of the time (26 years). A bottom-quarter close → the low, about 80–85%. Usually only one side breaks; about half on Monday. As an entry filter it added nothing (Phase 8) | `../prev_week_high_low_study_2026-12-12.md` |
| **How big NY is.** On average 0.54–0.72 × ADR, and ≥ 0.3 ADR (enough for a 2R target) on 90–96% of days. Monday's NY session is the smallest and Friday's the biggest in every period. The best size forecast is "about as big as the last 20 NY sessions" | `tests/phase9_range_report.md` |
| **Trade mechanics.** Enter on the 15m close back inside the zone, not a stop order above it. Use a fixed 0.15 × ADR stop, not a tight 1m swing stop. Take a plain 2R target. Second sweeps are worse | `tests/batch1_zone_entry_report.md`, `tests/phase8_combo_report.md` |

## 5. Why the book doesn't carry over (interpretation)
These are our interpretations, not test results.

- **A different market and timeframe.** The book reads 5-minute S&P e-mini charts in the US day session. Gold trades almost 24 hours, through three sessions with very different volatility. Most of our tests used 15m bars.
- **Description vs probability.** The book is an excellent *vocabulary* for what price is doing: spike, channel, trading range, two-legged pullback. What failed is its implied *odds* ("80% fail", "60% follow-through"). The first is useful for reading a chart; the second can't be traded on gold.
- **Volatility timing explains most of the "patterns".** Several apparent effects (session extremes, the first-hour range, "61% to the mid") disappeared once random paths with the same timing and size were used as the comparison. A lot of what looks like structure is just *when* the big candles happen.
- **Discretion isn't tested.** Our rules are mechanical versions of what the book describes. An experienced trader reading context may do better than our definitions, but that has to be shown with a forward record, not assumed.

## 6. What couldn't be tested from price data
- **Institutional stories:** "smart money", traps set by institutions, programs, hedge-fund flows. Candles and OANDA tick volume can't show who traded. We tested the price behaviour these stories predict, never the story itself.
- **Mindset, discipline and management advice:** for example, trade small, stop after losses, and the tired-trader warnings. These are sensible, but can't be measured from bars.
- **Channel-line overshoots (III):** the definition is too subjective to make mechanical.
- **M16 (London trend → lull → NY resumption):** too few qualifying days.

## 7. Limitations
- **Data:** OANDA's feed only. 15m was the main timeframe; 1m and 5m history was too short for multi-year tests.
- **What "not supported" means:** no evidence of an edge of practical size. It does not prove that the effect is exactly zero. Small edges (about 1–2 percentage points) can't be ruled out, but they would be smaller than costs.
- **The years used** cover different price and volatility regimes (gold at about 1,300 in 2019 vs about 4,000–5,000 in 2026). That's a strength for robustness, but costs weigh more heavily in the cheaper years.

## 8. Bottom line for trading XAUUSD
1. **Don't use any book pattern as a reason to enter on its own.** Use the book's terms to *describe* the market.
2. **Plan around timing and size,** which are predictable: NY and the day open set the extremes; NY usually moves 0.5–0.7 ADR; Friday is biggest and Monday smallest; and last week's close position points to which side will break.
3. **If you trade the zone setup:** NY only, entry on the 15m close, a fixed 0.15 × ADR stop and a 2R target. Expect about breakeven. Use minimum size or paper until a forward record says otherwise.
4. **The only open question left** is whether *your own* discretionary reading adds what the mechanical rules don't. That can only be answered with a forward log (`practice/PROGRAMME.md`, Level 3).

---
**Where everything is:**
- **Notes:** `notes/`.
- **Hypotheses:** `SYNTHESIS.md`.
- **Tests:** `tests/batch1…batch9`, `phase8`, `phase9`.
- **Catalogue:** `REJECTED_HYPOTHESES.md`.
- **Playbook:** `framework/`.
- **Training:** `practice/`.
- **Charts:** `encyclopaedia/`.
