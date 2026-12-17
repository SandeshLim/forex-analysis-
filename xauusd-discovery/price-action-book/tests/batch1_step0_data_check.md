# Batch 1, step 0: Bar Replay data check (17 Dec 2026, 22:25–22:45 UK)

**Purpose:** protocol §6 precondition. This check reads **coverage only** (bar counts and first/last timestamps). No prices were analysed and no statistics were computed.

## Method
- The TradingView chart tab was put into Bar Replay through the page's own replay controller (`_loadReplayController().controller`: `enableReplayMode`, then `selectDate(chartWidget, timeMs)`). History was loaded with `mainSeries().requestMoreData` until the bar count stopped growing. Bars were read with `mainSeries().bars()`.
- **Chart state before:** OANDA:XAUUSD, 1m, autoscale off, studies "FXN - Asian Session Range" and "Volume".
- **Chart state after:** replay closed; the chart is back on live OANDA:XAUUSD 1m (last bar 21:59 UTC 17 Dec), autoscale off, the same studies. No trading controls were touched.

## Results
| Replay point (UTC) | TF | Bars loaded | Coverage |
|---|---|---|---|
| 2023-04-28 21:00 | 1m | 20,618 | 2023-04-09 22:03 → 2023-04-28 20:57 (about 3 weeks) |
| 2023-04-28 21:00 | 15m | 21,554 | 2022-05-31 → 2023-04-28 20:45 (about 11 months) |
| 2023-04-28 21:00 | 1H | 24,300 | 2019-03-20 → 2023-04-28 20:00 |
| 2023-04-28 21:00 | 4H | 16,300 | 2012-10-05 → 2023-04-28 17:00 |
| 2023-04-28 21:00 | 1D | 13,977 | starts 1833 (the series is spliced with old gold history) → 2023-04-27 |
| 2019-04-26 20:50 | 1m | 23,564 | 2019-03-31 22:00 → 2019-04-26 20:49 (about 3.7 weeks) |

## Verdict
**Step 0 passed.**
- Replay windows give 1m, 15m, 1H, 4H and daily OANDA:XAUUSD bars for both the validation (2023–24) and holdout (2019–21) periods.
- The same JavaScript bar API reads them.
- Bars after the replay point are hidden, so each window has no look-ahead by construction.

## Consequences (written as protocol amendment A1 before any results)
- A 1m replay window covers about 3–3.7 weeks before the replay point, depending on the year's bar density, not a fixed 3.5 weeks.
- Each window is defined by its replay point: **the Friday 20:50 UTC that falls 18 days after the window's start Monday.** The test period is the 1m coverage, and the 15m/1H/4H/1D history before it provides the context (zones, ADR, trend).
- Daily history before 2005 is spliced and not OANDA-specific. It isn't used: ADR needs only 14 days.
