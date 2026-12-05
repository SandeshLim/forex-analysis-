# Chart drawing conventions (user preference; updated 30 Nov 2026)
- Never put "Claude" in any label on the user's chart.
- Feed: always OANDA:XAUUSD.

## Colours

| Zone | Colour (fill / border) | Meaning |
|---|---|---|
| Primary sell | Red `rgba(220,38,38,0.22)` / `rgba(220,38,38,0.8)` | Strongest qualifying sell area under the ranking rules |
| Primary buy | Green `rgba(22,163,74,0.22)` / `rgba(22,163,74,0.8)` | Strongest qualifying buy area under the ranking rules |
| Secondary sell | Brown `rgba(139,90,43,0.25)` / `rgba(139,90,43,0.8)` | Possible resistance or a brief bearish reaction |
| Secondary buy | Blue `rgba(37,99,235,0.20)` / `rgba(37,99,235,0.8)` | Possible support or a brief bullish reaction |

Grey is reserved for sessions (the Asian Session Range indicator), so secondary sell zones are brown, not grey.

## Labels
Each label shows, in this order:
1. Rank and side
2. Exact boundaries
3. Originating timeframe
4. Formation time
5. Evidence (sources)
6. Trend alignment (trade direction, or obstacle/target only)
7. Entry requirement
8. Invalidation

Full details for each zone go in that day's zone plan file. Ranking rules are in `ZONE_METHOD.md`.

## Session hours (user's definition, confirmed 5 Dec 2026, UK time)
- London: 08:00–12:00.
- New York: 13:00–17:00.
- 12:00–13:00 belongs to **neither** session.

Earlier studies used London 07–12 and New York 12–21, so they should be re-run with these hours.
