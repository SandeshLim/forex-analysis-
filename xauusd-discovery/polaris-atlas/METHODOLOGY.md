# FE9 Polaris — Session Probability Atlas: research methodology (draft for approval)

**Status:** methodology agreed on 30 Dec 2026. No research has been run yet.

**Decisions (30 Dec):**
- **Indicator:** FE9 Polaris Christmas Edition v2.1 defines the sessions and levels.
- **Data loading:** this weekend (2–3 Jan 2027), while markets are closed.
- **Raw observation dataset:** a private spreadsheet, not the public repo.
- **Trade-test costs:** 0.6-point spread + 0.2-point slippage per round trip (0.8 + 0.2 in Asia).
**Project folder:** `xauusd-discovery/polaris-atlas/`. It is separate from all earlier work and from your indicator, which won't be modified.

---

## 1. Settings confirmed from your chart (read-only, 30 Dec 2026)
Indicator **FE9 Polaris Christmas Edition v2.1** on OANDA:XAUUSD:

| Input | Value | What the research will use |
|---|---|---|
| Asian session (New York time) | 20:00–02:00 | **ASH / ASM / ASL** from these bars (usually 01:00–07:00 UK) |
| London session (New York time) | 03:00–07:00 | **LDH / LDM / LDL** (usually 08:00–12:00 UK) |
| New York session (New York time) | 08:00–12:00 | **NYH / NYM / NYL** (usually 13:00–17:00 UK) |
| Asian extension | to 11:30 New York | Not used as a level; noted for screenshots |
| London / NY extension | to 17:00 New York | as above |
| Previous day / week levels | PDH/PDL/PDM and PWH/PWL/PWM on | Included as reference levels |
| Confluence tolerance | 0.5 pip; max group width 1.5 pip; pip = $0.10 | **$0.05 tolerance, $0.15 group width**, tested against alternatives (section 8) |
| Memory | 15 trading days, H/L levels, combined detection | "Historical session levels" = the H/L of the last 15 trading days' sessions |
| ADR | 21 days | ADR21 from completed days only, as Polaris shows it |

- **Trading day:** 17:00 New York to 17:00 New York, matching how OANDA and Polaris roll the day.
- **Clocks:** sessions are fixed in New York time, so they keep their New York clock times through every daylight-saving change. In the weeks when only the US or only the UK has changed its clocks, the UK times shift by an hour; each day's UK times are recorded with it.
- **Between-session periods** (studied separately, never credited to the next session):
  - Asia close → London open: 02:00–03:00 New York;
  - London close → NY open: 07:00–08:00;
  - NY close → next Asia: 12:00–20:00.
- **Holidays and short days:** any session missing more than 10% of its minutes is excluded and listed. Days with an early close are flagged.

## 2. Data availability (checked)
| Source | Coverage | Notes |
|---|---|---|
| Live 1m on your chart | About the last 5–6 weeks | Too short on its own |
| **Bar Replay 1m** | About 20,000 one-minute bars (≈ 3–3.5 weeks) per replay load. 1m replay worked back to at least 2019 in earlier studies | **Five years of 1m needs about 85–95 replay loads**, about 1.5–2.5 hours of chart time in total |
| 15m / 1H / 4H | Already proven for 2019–2026 | For the higher-timeframe trend and ADR context only |

- **No substitution:** the five-year study will be done on 1m, as you asked. If any period's 1m can't be loaded, it will be reported as a gap, not filled from another timeframe or provider.
- **Integrity checks on every load:** the first and last bar, the number of minutes per session, duplicate or missing minutes, and a cross-check of each day's high and low against the 15m data.

## 3. How the work is split (to keep the test honest)
| Period | Role | Note |
|---|---|---|
| **2022–2023** | **Discovery:** explore, measure, form hypotheses | Free exploration, all labelled as discovery |
| **2024–2025** | **Validation** | Hypotheses written down **before** this data is loaded |
| **2026** | **Final holdout** | Opened once, at the end |

**Exception:** I already looked at 2026 today (the Asia high/mid/low acceptance study). Those specific claims keep their own pre-registered test (2024–25 validation, then 2019 and 2021–23). That 2026 work is disclosed in the final report.

## 4. Definitions (fixed before any result is seen)
**Levels.** ASH/ASM/ASL, LDH/LDM/LDL and NYH/NYM/NYL from the session minutes; PDH/PDM/PDL, PWH/PWM/PWL; historical session levels (15-day memory).

**How price interacts with a level.** Four separate time windows are fixed in advance and *all* reported; the "best" one is not chosen afterwards.

| Behaviour | Definition |
|---|---|
| Wick sweep | A 1m high above the level (or low below it), with the 1m close back on the original side |
| Candle-close break | A close beyond the level on the 1m, 5m and 15m timeframes (three versions, all reported) |
| Sustained acceptance | Closes beyond the level for 15 / 30 / 60 minutes in a row, or until the session ends |
| Failed break | A close beyond, then a close back inside within 15 / 30 / 60 minutes |
| Retest | After acceptance, price returns to within 0.1 × ATR(1m, 60) of the level and holds (no 15m close back through it) |
| Structural reversal | After a break, a break of structure in the opposite direction (definition below) within 60 minutes |

**Swing structure** (only known once it would have been visible in real time):
- **Swings:** 1m and 5m swing points with *k* bars on each side (k = 3 and 5, both reported), confirmed only *k* bars after the swing.
- **HH / HL / LH / LL:** the usual sequence of those swings.
- **CHoCH:** the first break against the current swing sequence.
- **BOS:** a break in the direction of the sequence.
- **CHoCH + LH + bearish BOS:** that exact sequence, timed (the mirror for bullish).

**Other confirmations:**
- **Displacement candle:** body ≥ 2 × the median 1m body of the previous 60 minutes.
- **Abnormal candle:** range ≥ the 95th percentile of the trailing 20 days.
- **Tick-volume expansion:** ≥ 2 × the median of the same minute over the trailing 20 days. Tick volume is a measure of activity, not proof of who traded.

**Session geometry** (all as numbers, not labels):
- the overlap % of the two ranges;
- the distance between midpoints, in the previous range's units;
- open and close positions in the previous range (0 = low, 1 = high);
- the share of the range above or below ASM;
- range ratios (London ÷ Asia, NY ÷ London, NY ÷ Asia) and each session as % of ADR21.

**Ambiguity:** if a single 1m candle touches two relevant levels and the order can't be known, the observation is marked ambiguous and counted separately.

## 5. What gets measured for every event
- **Forward measures:** the direction and size of the move 5, 15, 30 and 60 minutes after the event, at London close, at NY close and at the day end.
- **Excursions:** maximum favourable and adverse excursion, plus the time to reach the next level of the same family.
- **Context recorded with every event**, from data available at the time only:
  - the 4H/1H trend (break of structure);
  - daily and weekly structure;
  - ADR21 and how much of it has been used so far;
  - day of week;
  - distance to PDH/PDL/PWH/PWL;
  - the previous session's direction and the number of consecutive same-direction sessions;
  - the opening gap;
  - time within the session;
  - the regime (trending up, trending down or ranging, by a fixed rule).

## 6. Controls (how "real" is separated from "mechanical")
1. **Random-direction paths:** every candle keeps its time and size, but its direction is randomised, with 200 copies. This keeps volatility timing (big candles at the opens) and removes direction. Earlier phases showed several "session patterns" are just this mechanics.
2. **Distance-matched levels:** each real level is compared with dummy levels at the same distance from price, with no special meaning. This tests whether ASM, for example, matters, or whether any level that close behaves the same.
3. **Martingale baseline:** for "reaches A before B", the plain distance-based probability.
4. **Random-path check before real data:** every measurement script is run on synthetic paths first, to catch biases such as the six found in earlier phases.

## 7. Statistics
- **Every probability is reported with:** the number of eligible days or events, successes and failures, the baseline and control values, the difference, a 90% confidence interval from a day-block bootstrap, and a breakdown by year and regime.
- **Multiple comparisons:**
  - a **small confirmatory family** (about 10–15 hypotheses, written down after discovery) uses Holm correction;
  - everything else is labelled **exploratory**, with false-discovery-rate control (Benjamini–Hochberg).
- **Minimum samples:** results from fewer than 30 events are shown but labelled "too small to rely on".
- **Validated** = the same sign in discovery and validation, significant after correction in validation, and the same sign in the 2026 holdout.

## 8. Confluence (after the single-level work)
- **Overlaps:** counted with your tolerance ($0.05 / $0.15) **and** alternatives (0.02 / 0.05 / 0.10 × ATR), with the tolerance chosen on discovery data and checked on validation data.
- **Independent evidence only:** mechanically linked levels aren't counted twice. For example, if Asia made the day's high, ASH is the same price as the current day's high.
- **Reported by number of overlapping levels (1, 2, 3, 4+), combination and level age:**
  - reaction frequency and strength;
  - break, reversal and continuation rates;
  - favourable and adverse movement, and time to react.

## 9. If a pattern validates: trade test
Defined entries, stops and targets, with a 0.6-point spread + 0.2-point slippage (0.8 + 0.2 in Asia), as agreed on 30 Dec. Two things are reported separately: **the chance of reaching a level**, and **the expectancy of a trade**.

## 10. Visual deliverables
- **Real TradingView screenshots, from Bar Replay,** of your layout with the Polaris boxes and levels, at four stages: before the event, the first reaction, confirmation or invalidation, and the final outcome.
  - Replay hides future candles, so the early stages can't show future levels.
  - Annotations (arrows, CHoCH/BOS labels, the probability, the sample size) are added as temporary drawings and removed after each screenshot.
  - **HD:** the browser window is resized to 1920 × 1080 for captures and then restored.
- **Simplified diagrams** for memorising each pattern, drawn as original schematics.

## 11. Deliverables (your list, mapped)
| # | Deliverable | Form |
|---|---|---|
| 1 | Five-year quantitative report | Document (`REPORT.md`, plus a doc version if you want) |
| 2 | Raw observation dataset with timestamps | Private spreadsheet (agreed 30 Dec), not the public repo |
| 3 | Session probability matrix | Sheet + summary table |
| 4 | Compression / expansion report | Section + charts |
| 5 | False-breakout and sweep catalogue | Section + chart library |
| 6 | Market-structure confirmation report | Section |
| 7 | Polaris confluence report | Section |
| 8 | HD chart library | PNG folder (only screenshots and derived levels are committed, no raw bars) |
| 9 | Visual pattern atlas | Diagrams + examples |
| 10 | Ranked validated patterns | Table with conditions, confirmation, probability, n, move, time, invalidation, examples and limits |
| 11 | Failed or misleading patterns | Table |
| 12 | Open questions | List |
| 13 | Simple educational guide | Short document |

## 12. Known limitations (stated up front)
- **Economic announcements:** I don't have a reliable timestamped history of US releases. Without one, only the regular slots (the 8:30 New York weekly claims on Thursdays and the jobs report on the first Friday) can be marked, and they'll be labelled as approximate.
- **Data:** OANDA quotes only, with tick volume. Candles can't show who traded or why.
- **What's already known:** earlier phases found that most session "patterns" on gold disappear once volatility timing is controlled for. This study is designed to find whatever survives that control, and it may find little.
- **Time:** loading five years of 1m data takes the chart over for roughly 2 hours (it can be split into blocks). The full atlas, with screenshots, is a multi-session project.

## 13. Phases
1. **Data load and checks:** 2022–23 first, then 2024–25, and 2026 last.
2. **Discovery** (2022–23): every section of your brief, descriptive, with controls.
3. **Pre-registration** of the confirmatory hypotheses, committed before the 2024–25 data is loaded.
4. **Validation** (2024–25), then the **holdout** (2026).
5. **Trade tests** for anything that survives.
6. **Screenshots, atlas and guide.**

## Log
- **30 Dec 2026, 11:05 UK. The user asked to start today** instead of the weekend. The weekend task was cancelled.
- **Bar Replay 1m test:** one load returned 20,332 bars, covering 2–23 Jan 2022 (exactly 3 weeks). 2022–23 needs about 36 loads.
- **Random-data check of `atlas_code.js`:** on synthetic 1m random walks with session-shaped volatility, real vs sign-flipped tables should match.
  - The first run (1 seed, 20 flips) flagged 2 of 64 numbers at |z| > 2.5, both the "rest of day reaches the opposite Asian extreme" measure.
  - Re-run over 8 seeds × 12 flips: those measures averaged −0.3 and −1.5 points (se 1.0 and 1.5). No systematic bias.
  - **The code passes. No change.**
