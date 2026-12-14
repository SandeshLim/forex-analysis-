# NAS100 live session test: plan (written 14 Dec 2026, before any outcomes)

**Purpose:** a forward test of whether the NAS100 zone method (`../ZONE_METHOD_NAS100.md`) does better than arbitrary bands, using only sessions that happen after the zones are drawn. Nothing here is a backtest; every row is recorded live.

## Routine for each session
1. **Cut** before the session, normally 12:30 UK for New York, and today 11:30. Generate zones from bars closed by then and save `plans/zone_plan_YYYY-MM-DD_<session>.md`. Draw the cores on the NAS100 layout only.
2. **Controls:** for every drawn core, one control band of the same height is fixed at the cut. It sits 1–2 core-heights away, on the same side of price, and overlaps no real zone. Controls are recorded in the plan file but not drawn on the chart.
3. **Review** after 17:15 UK: `reviews/review_YYYY-MM-DD_<session>.md`, plus one row per zone and control in `../ZONE_LOG.md`. Outcomes come from 15m bars (1m for triggers). No zone is edited after the cut.
4. **Trades:** only trend-aligned primary zones with sweep + 15m reclaim + 1m confirmation. Each is logged with entry, stop, exit and R, including any that are skipped.

## When to judge it
- No conclusion before **40 trading days and at least 150 touched primary zones**.
- **Primary comparison:** reaction rate of touched primary zones vs their controls, with a bootstrap over days.
- **Secondary checks:** pause and fail rates; New York-open (14:30–16:00) touches vs later ones; trend-aligned vs counter-trend.
- **Trades:** expectancy in R after costs. Costs are to be fixed before the first trade from the user's broker spread on VANTAGE:NAS100; until then, 1.5 index points per round trip plus 1 point of slippage on stops is assumed.

**What would count as success:** primary reaction rate above controls by more than the bootstrap interval. If not, the zones are a map, not an edge, which is what we found for gold's secondary zones.

## Kept separate from gold
NAS100 files live only in `nas100-discovery/` and drawings only on the NAS100 layout. Gold findings are listed in `../README.md` as untested hypotheses for NAS100.
