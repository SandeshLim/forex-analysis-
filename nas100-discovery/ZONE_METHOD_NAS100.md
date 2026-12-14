# NAS100 zone method (v1, 14 Dec 2026)

This is the gold method v2 (`../xauusd-discovery/ZONE_METHOD.md`) moved to NAS100. Every distance is a share of **ADR**, the average daily range of the last 14 completed trading days (trading day ends 17:00 New York). On 14 Dec 2026, ADR = 740.6 points.

Only bars that **closed at or before the cut time** are used. The bar still forming is dropped.

## 1. Candidate sources
| Source | Definition | Band | Weight |
|---|---|---|---|
| 4H swing point | Pivot with 3 bars each side, last 30 days | Wick extreme to max(body edge, wick − 3% ADR) | 3 |
| 1H swing point | Same rule, last 10 days | As above | 2 |
| 1H base | 2–6 bars with range ≤ 1.2 × ATR14 and no body > 0.8 × ATR, followed by a 1H displacement close beyond the range | Far wick to near body edge | 2 (0 if touched 2 or more times since) |
| 15m base | Same rule on 15m, last 3 days | As above | 1 (0 if touched 2 or more times) |
| Flip | A broken base keeps its bounds; its role (support or resistance) comes from where price is now | Same | Same |
| Session extreme | Asia 00–07, London 08–12 and New York 13–17 UK highs and lows, last 3 trading days | ± 0.5% ADR | 1 |
| Round number | Multiples of 100 | ± 0.5% ADR | 1 |

## 2. Merge, rank, core
- **Merge:** bands within 1% ADR of each other are merged, as long as the merged zone is at most 12% ADR tall. Only zones within ±45% ADR of the price at the cut are kept.
- **Primary:** score ≥ 4, at least one 4H or 1H structural source, and at least 2 sources. Everything else is **secondary**.
- **Core:** the 4% ADR slice of the zone with the most overlapping source weight. This slice is what gets drawn (about 30 points on 14 Dec).
- **Trend:** the latest 4H break of structure (a close beyond the last confirmed 4H swing) sets the direction.

## 3. Use (carried over from gold, untested on NAS100)
- **Trend-aligned primary zones:**
  - Entry only after a sweep beyond the far edge, then a 15m close back inside.
  - On 1m, wait for a lower high (sells) or higher low (buys), then a close beyond the sweep candle.
  - Stop at the sweep extreme ± 0.5% ADR.
- **Counter-trend primary zones** are targets or obstacles only. **Secondary zones** mark possible pauses only.
- **No touch entries.**
- **Void:** a 15m close beyond the far edge by 0.6 × ATR15.
- **Outcome scale after the first touch:**
  - 20% ADR or more away = reaction.
  - 8–20% ADR = pause.
  - Under 8% ADR = fail.
- **NAS100-specific note:** the US cash open (14:30 UK; 13:30 UK during the weeks when only the US has changed its clocks) usually brings the day's biggest volatility burst. Zones are most likely to be tested in the first 60–90 minutes after it.
