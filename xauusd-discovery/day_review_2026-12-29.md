# Day review: Tue 29 Dec 2026, OANDA:XAUUSD (UK time)

**The user's observation:** Asia finished above the previous day's midpoint (PDM). London dipped first, then rallied straight up to take the Asia high, and then the market fell.

## What happened (facts from the 15m bars)
| Time | Event | Price |
|---|---|---|
| Mon 28 Dec | Previous day: high 3643.4, low 3581.7, close 3594.4. **PDM = 3612.5** | |
| 00:00–06:59 | Asia: low 3595.0 (02:00), **high 3619.5 (06:30)**. Closed 3614.8, only **2.3 points above the PDM** | |
| 07:00–07:15 | Before London, price already poked above the Asia high (3621.4) | 3621.4 |
| 07:45 | **The dip:** down to 3610.5, just under the PDM | 3610.5 |
| 08:00–08:30 | **The run:** straight up through the Asia high to the **day's high, 3624.2 (08:30)** | 3624.2 |
| 08:30 close | **The 15m candle closed back inside sell zone #8 (3619.4–3622.7)**, after sweeping above its top | 3621.3 |
| 08:45 | Closed back below the Asia high | 3615.5 |
| 10:30 | The London leg down hit 3584.2 | 3584.2 |
| NY 13:00–17:00 | Bounce to 3599.4 (13:30), then down to 3552.4 (16:45) | |
| 19:30 | **Day low 3537.4.** Close 3542.9 | |

**Size of the move:** from the 08:30 high to the 19:30 low was 86.8 points, about **1.04 × ADR** (83.5): a full trend day down.

## How it lines up with the morning's plan (`zone_plan_2026-12-29_asia_ny.md`)
- **Zones voided first:**
  - zone #1 (3608.9–3612.3) by the 07:00 close of 3619.2 (void level 3616.2);
  - zone #5 (3613.1–3616.4) by the 08:30 close of 3621.3 (void level 3620.3).
- **Zone #8 (3619.4–3622.7, trend-aligned sell, void level 3626.6)** got the exact pattern the rule waits for: a sweep above its top (high 3624.2), then a 15m close back inside (3621.3).
  - With the playbook mechanics: entry 3621.3, stop 3633.8 (12.5), target 3596.3 (25).
  - The target was hit at 10:30 without the stop being touched: about **+1.9R after costs**.
  - **But it formed in London (08:30), and the tested rule is NY only.** So it was outside the user's rules and the tested version. It's recorded as an observation, not a trade.

## Interpretation
- **The trend did the heavy lifting.** The 4H trend has been down since 21 Dec, and the London rally was a counter-trend push into overhead sell zones. The rally ran out exactly where a trend-aligned sell zone and the Asia high overlapped.
- **The "dip, then run to the Asia high" shape is a liquidity sweep:**
  1. the 07:45 dip shook out early buyers and pulled price under the PDM;
  2. the run above the Asia high cleared stops resting there;
  3. sellers then pushed it back inside within one bar.

  Whether that reflects institutional activity can't be proven from candles; the description is of price behaviour only.
- **Being above the PDM was not much of a bullish signal.** Asia closed only 2.3 points above it (about 3% of ADR), which is effectively *at* the PDM.

## How often does this happen? (2026, 15m, 228 days; descriptive)
Days where **Asia closed above the PDM and London took the Asia high (but not the Asia low)**: **n = 39**.

| What followed | Share | All days |
|---|---|---|
| London closed back below the Asia high | 49% | 85% |
| The day's high was made in London | **18%** | 7% |
| The day went on to break the Asia low | **38%** | 71% |
| The day closed below the Asia close | **36%** | 52% |

With the extra condition "London dipped first, then took the Asia high": n = 16. 63% closed back below the Asia high, 19% made the day's high in London, 50% broke the Asia low. That sample is too small to rely on.

**Reading the table:**
- Tuesday's outcome (London high = day high, followed by a full reversal through the Asia low) happens on **roughly 1 in 5** of these days.
- **More often, the day carried on higher.** 64% closed above the Asia close.
- So "London takes the Asia high, then it falls" is not a rule. The real lesson is the **confluence**: an Asia-high sweep that runs **into a trend-aligned sell zone** and **closes back inside** is the setup the playbook already describes.
