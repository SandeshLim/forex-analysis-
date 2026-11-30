# XAUUSD Asia zones: Tuesday 1 Dec 2026 (00:00–07:00 UK)

- **Feed:** OANDA:XAUUSD.
- **Latest candle examined:** the 15m candle 21:45–22:00 UK on 30 Nov (close 3626.75); the 1H candle 21:00–22:00.
- **Drawn on layout:** lT6ifFR6.
- No trades placed. Physics and astronomy are not used: there is no independently validated predictive evidence for them.

## Structure at the cut
- **4H trend: up** under our rule. The last BOS was a close above 3607.2 on 27 Nov. No 4H BOS down has occurred; the last confirmed 4H swing low is 3426.8. The 4H swing high of 3704.5 was confirmed at 14:00 on 30 Nov.
- **1H trend: down.** The 1H BOS down came on 30 Nov at about 13:00.
  - Last 1H swing high: 3661.1 (15:00). A 1H close above it would flip the 1H up.
  - Last 1H swing low: 3608.6 (14:00).
- **Volatility:**
  - ATR(15m) = 6.86.
  - 20-day average daily range = 106.5.
  - 30 Nov range: 3608.6–3704.5.

## Statistics: how far does Asia travel from the 22:00 close? (68 days, Sep–Nov)
- **Asia range:** median 45.3; middle half of days 38.0–62.7.
- **Highest point above the 22:00 close:** median 19.9, 75th percentile 35.0, 90th percentile 54.6.
- **Lowest point below the 22:00 close:** median 19.1, 75th percentile 36.6, 90th percentile 50.2.

Number of days (out of 68) on which Asia reached at least this distance from the 22:00 close:

| Distance | 10 | 15 | 20 | 25 | 30 | 40 | 50 |
|---|---|---|---|---|---|---|---|
| Up | 53 | 45 | 34 | 25 | 21 | 16 | 9 |
| Down | 51 | 42 | 31 | 27 | 22 | 12 | 8 |

These are historical frequencies, not probabilities for tomorrow.

## Backtest: sweep-and-reclaim entries on `__gen` zones
Setup: 45 days, 24 Sep – 30 Nov; first touch only, within 23 hours of a 22:00 cut; target 2R.

| Group | Trades | Win % | Total |
|---|---|---|---|
| All zones | 114 | 36% | +9R |
| Primary | 45 | 42% | +12R |
| Secondary | 69 | 32% | −3R |
| Primary, aligned with the 4H | 23 | 43% | +7R |
| Primary, against the 4H | 22 | 41% | +5R |
| Primary, aligned with the 1H | 17 | 65% | +16R |
| Primary, against the 1H | 28 | 29% | −4R |
| **Primary, with the 4H but against the 1H** (today's buy situation) | 11 | 27% | **−2R** |
| Same, zone has a 4H source | 7 | 29% | −1R |
| Primary entries during Asia hours | 29 | 41% | +7R |

**Reading:**
- In this sample the 4H filter did not separate winners from losers. The 1H did.
- Lesson L4 from the New York review (prefer zones with a 4H source when the 1H opposes the 4H) is **not supported** (n = 7).
- All samples are small.

## Zones
**Trade direction:** the agreed rule (4H up) allows buys only. Sell zones are obstacles or targets.

| # | Rank / side | Range | Distance from 3626.75 | Evidence | Role |
|---|---|---|---|---|---|
| 1 | Primary sell (red) | 3658.1–3667.2 | +31 to +40 | 30 Nov New York high 3661.1; 1H swing highs 3661.1 and 3665.8; 30 Nov London high; 15m bases (score 9) | Obstacle / far target |
| 2 | Primary sell (red) | 3638.8–3650.5 | +12 to +24 | Broken 30 Nov Asia and London lows (3646.5–3647.1); 1H swing high from 24 Nov; fresh 1H base 21:00; 15m bases; round 3650 (score 11) | Obstacle / target 2 |
| 3 | Primary sell (red) | 3628.0–3637.1 | +1 to +10 | 1H swing highs from 23 Nov; 15m flip at 18:00; 15m base at 20:15 (score 6) | Obstacle / target 1 |
| 4 | **Primary buy (green)** | **3615.6–3622.8** | −4 to −11 | 27 Nov New York low 3616.1 (swept and held on 27 Nov); 1H swing lows (27 Nov 15:00, 23 Nov 23:00) (score 5) | Trade zone A |
| 5 | **Primary buy (green)** | **3604.2–3614.5** | −12 to −22.5 | 4H swing high 3607.2 (26 Nov), now acting as support; 30 Nov New York low 3608.6; three 1H swing lows (score 12) | Trade zone B; second visit |

**Not drawn:**
- Primary buy 3594.0–3605.1 (score 5). It lies 22–33 points down, a distance reached on 22–27 of 68 days.
- All secondary zones, because secondary entries tested at −3R.

## Entry, invalidation and targets (buys only; the tested sweep definition)
- **Entry trigger:**
  1. Price trades below the zone's far edge (A: 3615.6; B: 3604.2).
  2. Within 8 15m candles, a 15m candle closes back above that edge, and closes above its open.
  3. Enter at that close.
  4. Optionally refine on 1m: a higher low, then a close above the sweep candle's high.
- **Stop:** sweep extreme − 0.5.
- **Invalidation before a trigger:** a 15m close more than 0.6 × ATR15 below the far edge. At the current ATR that is A < 3611.5, B < 3600.1.
- **Targets:**
  - A: 2R, then 3628.0, then 3638.8.
  - B: 2R, then 3615.6–3622.8 (that area may act as resistance if it broke), then 3628.0.
  - Skip any trade with less than 1R of room to the first red zone.
- **No touch entries.**

## Blind spots
- **Both buy zones are with the 4H but against the 1H.** That group was −2R over 11 trades in the backtest. **The agreed rule permits them, but the evidence is weak.** Options: wait for a 1H close above 3661.1 (unlikely in Asia), or trade at reduced size.
- **Zone B is on its second visit** (14:00–14:30 today). Repeat-visit behaviour has not been tested.
- **Price starts inside a cluster:** zone 3 begins 1.3 points above the current price, so Asia may open with a rejection or a break straight away.
- **Event risk:** Asian data and a holiday-thinned week. I could not verify tomorrow's release times, so check the calendar before 00:00.
- **The 4H trend-change line (3426.8) is far away,** so the 4H filter reacts slowly.
- **Prior near-misses:** three turns came within 1.2 points of a zone edge. A tolerance has not been adopted.
