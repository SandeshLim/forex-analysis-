# Research roadmap

| Phase | Work | Output | Status |
|---|---|---|---|
| 0 | Inventory, roadmap and register | This folder | **done (17 Dec 2026)** |
| 1 | Read the terms, the introduction and the Part I intro | notes/00 to notes/02 | **done (17 Dec 2026)** |
| 2 | Read Part I, chapters 1–12 (bars, signal bars, outside bars, second entries, pattern evolution) | notes/ch01 to notes/ch12 | done (17 Dec) |
| 3 | Read Part II, chapters 13–17 (trend lines, channels, micro channels, horizontal levels) | notes/ch13 to notes/ch17 | done (17 Dec) |
| 4 | Read Parts III and IV, chapters 18–26 (trend trading and trend day types) | notes/ch18 to notes/ch26 | done (17 Dec) |
| 5 | Synthesis | Master knowledge base; candidate setups ranked by **testability and expected usefulness** (not by the author's confidence); map of links to our earlier research | done (17 Dec): SYNTHESIS.md |
| 6 | Turn the top candidates into objective rules, pre-registered before testing | tests/*_protocol.md | in progress: Batch 1 protocol frozen 17 Dec (tests/batch1_zone_entry_protocol.md) |
| 7 | Backtests on OANDA:XAUUSD | tests/*_report.md; rejected-hypothesis catalogue | **Done 18 Dec: Batches 1–8, about 50 hypotheses.** Nothing directional and tradeable survived: zones, levels, trend claims, London side-holding, follow-through days, first-bar breakouts, signal bars, measured moves, three pushes, the strength checklist, climaxes, channel start, final flags, small-pullback sessions, last-hour drift and breakout pullbacks. One formal pass (B6 shaved-close bar) is too small to trade. Usable outputs: the hour map of daily extremes, entry-mechanics rules from Batch 1, and descriptive regularities (e.g. the 2026 NY-open reversal tendency). **Not tested:** M22 (can't be told from noise), Z10 (too rare), M13 counter-intuitive claims, T121 news delay. **next:** Phase 8 onward (deliverables) |
| 8 | Combine with our levels, testing each added condition one at a time | tests/phase8_combo_*.md | **done 18 Dec:** the pre-registered combination (0.15-ADR stop + NY + weekly prior) beats the base every year (+0.19 R in the holdout) but is not profitable (+0.04 / +0.06 / −0.17 R). The stop is the one supported change; the weekly filter adds nothing. The playbook has been updated |
| 9 | Visual encyclopaedia: annotated TradingView examples of success, failure and ambiguous cases, each marked with the earliest point it was recognisable | encyclopaedia/ | **version 1 done 18 Dec:** 15 annotated charts (tested setup success/failure/ambiguous; weekly prior; volatility clock; measured move, three pushes, final flag, third climax and strength checklist, each with a random success and failure), with an index and Figma notes |
| 10 | Prediction framework, entry and risk playbook, daily and weekly checklists | framework/ | **first version done 18 Dec:** framework/PLAYBOOK.md (what can and can't be predicted, weekly and session plans, tested entry/risk rules, rejected list, forward-log spec) and framework/CHECKLISTS.md. Built only on tested or measured findings |
| 11 | Education programme with Bar Replay exercises | practice/ | **version 1 done 18 Dec:** practice/PROGRAMME.md (3 levels: weekly prior and volatility-clock drills, the tested setup on 12 real 2026 NY signals, a "don't" drill, forward-log practice) and practice/ANSWERS.md |

**Phase 7 data (known limits):**
- OANDA:XAUUSD loads at most about 20,000 bars per timeframe on the chart:
  - 4H from 2014;
  - 1H from 2023;
  - 15m from Feb 2026;
  - 5m from Aug 2026;
  - 1m about 3 weeks.
- 30m, daily, weekly and monthly are expected to reach further back. To be checked.
- Bar Replay goes back to 2006 but cannot be exported in bulk.
- **Consequence:** lower-timeframe tests (1m, 5m) will have small samples. The book's 5-minute setups are best tested on 15m and 1H with the longer history, with any 5m test reported as short-sample.

**Phase 9 (19 Dec): NY session size forecast.** Not supported: it ranked days better in 2024–25 but not in 2023, and the level was miscalibrated. Descriptive keepers: NY ≈ 0.54–0.72 ADR; ≥ 0.3 ADR on 90–96% of days; Monday smallest, Friday biggest. `tests/phase9_range_report.md`.

**Batch 9 (19 Dec): every remaining testable claim** (M06a, M06c, M13a–c, M22, the late counter-move, B5, Z10, T121). All 10 not supported. **The book is fully tested.** Final summary: `CONCLUSIONS.md`.
