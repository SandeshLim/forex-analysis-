# NAS100 research and zones (separate from gold)

- Feed: **VANTAGE:NAS100** (US 100 Cash CFD) on the user's NAS100 TradingView layout. Never mixed with the gold folder (`xauusd-discovery`) or the gold layout.
- `ZONE_METHOD_NAS100.md`: how zones are generated. It is the gold method v2, with every point distance re-expressed as a share of NAS100's average daily range (ADR).
- `CHART_CONVENTIONS_NAS100.md`: colours, labels and sessions.
- `plans/zone_plan_YYYY-MM-DD_<session>.md`: one file per marking (zones and controls fixed at the cut).
- `reviews/review_YYYY-MM-DD_<session>.md`: what happened after each session.
- `ZONE_LOG.md`: one row per zone and control, filled after each session.
- `live/LIVE_TEST_PLAN.md`: rules for the forward live test and when it can be judged.

## What carries over from the gold research, and what does not
Nothing below has been tested on NAS100 yet. Treat it as a hypothesis until a NAS100 test is run.

| Gold finding | Status for NAS100 |
|---|---|
| Last week's close position hints which side of last week's range breaks (top quarter: 88% high break; bottom quarter: 85% low break) | Untested |
| Usually only one side of last week's range is taken; breaks cluster on Monday | Untested |
| A day closing back inside after a break makes a trip to last week's middle more likely | Untested |
| The previous week's 50% level is **not** special (it holds like any ordinary level) | Untested. Do not assume it is special on NAS100 either |
| Holds at any level are more likely with a close back on the approach side, a rejection wick, New York hours, a sweep, or high tick volume. None made money after costs on gold | Untested |
| Touch entries at zones lost money on gold (−27R over 165 trades); sweep-and-reclaim entries did better (+17R over 73) | Untested |
| Secondary zones were no better than arbitrary bands on gold | Untested |
