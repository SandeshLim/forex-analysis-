# Live Asia zones, 1 Dec 2026 (drawn at 04:34 UK, valid until 07:00)

- **Data:** the last closed 15m candle is 04:15–04:30 (close 3633.0). Live price at drawing: 3638.4. ATR15 = 10.8.
- **Overnight so far:**
  - Asia low 3587.4 at 02:00, after the 01:15 15m close at 3592.9 broke last night's zone B (3604.2–3614.5).
  - Asia high 3643.0 at 04:00.
  - Last night's zone A (3615.6–3622.8): broken at 00:00 with no reclaim trigger.
- **Trend:**
  - 4H: **up** (no change).
  - 1H: **up** since 04:00, when a 1H close at 3640.6 cleared the 23:00 swing high of 3636.1.
  - Both now agree with buys. In the backtest, the 1H-aligned primary group was +16R over 17 trades.

## Distance from the 04:30 price to the 07:00 close (69 days)
- **Down:** median 12.7, 75th percentile 17.7, 90th percentile 23.7.
  - Reached ≥10 on 41 days, ≥15 on 27 days, ≥25 on 7 days.
- **Up:** median 10.3, 75th percentile 18.6.
  - Reached ≥10 on 37 days.

## Zones

| Zone | Range | Evidence | Entry | Invalidation | Targets |
|---|---|---|---|---|---|
| Primary buy | 3628.0–3637.1 | Retest of the broken 1H high 3636.1, which is now acting as support; 1H swing highs from 23 Nov; 15m flip (score 9) | Sweep below 3628.0, then a 15m close back above it (bullish candle); stop at the sweep low − 0.5 | 15m close below 3621.5 | 2R; 3638.8; 3646.8 |
| Primary buy | 3608.6–3619.1 | The 03:00–03:15 15m base under the 03:30 rally; 1H swing lows at 3608.6, 3611.5 and 3616.1 (score 7) | Sweep below 3608.6, then a 15m close back above it | 15m close below 3602.1 | 2R; 3628.0; 3638.8 |
| Primary sell (obstacle) | 3638.8–3650.5 | Broken 30 Nov Asia and London lows; 1H base; round 3650; the 04:00 high 3643.0 (score 10) | No sell entry | — | Target 1 for buys |
| Primary sell (obstacle) | 3658.1–3667.2 | 30 Nov New York high; 1H swing highs (score 8) | No sell entry | — | Target 2 |

## Blind spots
- **Asia is already stretched:** the range so far is 55.6 points against a 45 median, and the ATR is elevated.
- **Little room for the near buy:** zone 1's top (3637.1) is only 1.7 points below sell zone 1. If an entry fills near 3628 with a deep stop, the trade may have less than 1R to 3638.8, so skip it in that case.
- **Zone 2 is 14–24 points down,** a distance reached by 07:00 on 7–27 of 69 days.
- **Release times for today were not verified.**

## Revision at 04:37: tighter zones plus secondary zones (replaces the table above)

**How the tighter zones were built:**
- Each primary zone was cut down to the 4-point band with the highest combined source weight.
- The sources left outside that core became secondary zones, each at most 4 points tall.
- Only zones from about 3600 to 3667 were kept.

| Rank / side | Range | Sources |
|---|---|---|
| Secondary sell (brown) | 3666.2–3667.2 | 30 Nov London high |
| Primary sell (red) | 3660.6–3664.6 | 1H swing highs 3661.1 and 3665.8; 30 Nov New York high; 15m bases |
| Secondary sell (brown) | 3652.2–3653.8 | 15m flip |
| Secondary sell (brown) | 3649.5–3650.5 | Round 3650 |
| Primary sell (red) | 3642.7–3646.7 | 1H base; 1H swing high 3646.8; 30 Nov Asia and London lows; 15m base |
| Secondary sell (brown) | 3638.8–3641.4 | 15m base |
| Primary buy (green) | 3632.1–3636.1 | Broken 1H high 3636.1 (the BOS level), now support; 1H swing highs; 15m flip. Void if a 15m close is below 3625.6 |
| Secondary buy (blue) | 3628.0–3631.0 | 1H swing high (23 Nov) |
| Secondary buy (blue) | 3619.8–3622.8 | 1H swing low (23 Nov) |
| Secondary buy (blue) | 3616.1–3619.1 | 1H swing low 3616.1 |
| Primary buy (green) | 3608.6–3612.6 | 1H swing lows 3608.6 and 3611.5; 15m base. Void if a 15m close is below 3602.1 |
| Primary buy (green) | 3604.2–3608.2 | 4H swing high 3607.2; 1H swing high and low; 30 Nov New York low. Void if a 15m close is below 3597.7 |
| Secondary buy (blue) | 3600.5–3603.5 | 1H swing low |
| Secondary buy (blue) | 3599.5–3600.5 | Round 3600 |

**Caveat:** the tighter zones were **not backtested at 4-point width.** The earlier tests used the merged widths, and narrower zones are more likely to be missed by a point or two.
