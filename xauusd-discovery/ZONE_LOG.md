# Zone outcome log (OANDA:XAUUSD)

Each row is a zone known before it was revisited.

**Outcome classes** are measured from the near edge after the first touch, before any 15m close beyond the far edge:
- **reaction:** 20+ points away
- **pause:** 8–20 points away
- **fail:** under 8 points
- **missed:** the zone was identifiable by the rules but was not drawn

All times are UK.

## 27 Nov 2026

| Plan | Zone | Known at | First touch | Result | Class |
|---|---|---|---|---|---|
| Asia plan | S1 sell 3579.3–3586.6 | 26 Nov 18:25 | 01:45 | 15m close 3594.2 beyond it | fail |
| Asia plan | S2 sell 3600.0–3607.2 | 26 Nov 18:25 | 02:00 | 15m close 3614.8 beyond it | fail |
| Asia plan | B1 buy 3551.3–3555.9 | 26 Nov 18:25 | not touched (low 3557.7) | — | untouched |
| Reset 05:40 | S1 sell 3659.3–3666.7 | 05:40 | before 05:40 | Trigger at 05:33, then stopped at 08:00 (−1R) | trade loss |
| Reset 05:40 | S2 sell 3672.3–3681.3 | 05:40 | 08:15 | Spike to 3685.4, low 3655.6 by 13:00 (+2R, London, 15m resolution) | reaction |
| Reset 05:40 | B1 buy 3621.2–3626.9 | 05:40 | 14:30 | Sweep to 3616.1 at 15:54; reclaim buy +2R; high 3655.9 | reaction |
| Reset 05:40 | B2 buy 3600.0–3612.2 | 05:40 | not touched (low 3616.1) | — | untouched |
| 15:10 review | S3 sell 3638.5–3645.9 | 15:10 | 17:15 | High 3640.5, then low 3628.9 at 17:46 (9.6 points from the near edge); broken by the 17:45 15m close at 3648.2 | pause |
| Rule replay at 17:45 | Primary sell 3643.8–3651.3 | 17:45 (sources from 07:00–14:00) | 17:45 | Swept to 3655.9, best move 5.9 points from the near edge, then gapped above on 30 Nov | fail |
| Rule replay at 17:45 | **Secondary sell 3652.4–3655.4** (27 Nov London low 3652.9; 15m flip of the 08:15 base, flipped 13:30) | 13:30 | 18:06 (high 3655.9, +0.5 above) | Low 3637.9 by 18:35, 14.5 points; broken on the 30 Nov open | **missed (not drawn); pause** |
| Rule replay at 17:45 | Secondary sell 3634.1–3637.1 (1H swing high, 23 Nov) | 17:45 | 17:45 | 15m close 3648.2 straight through | fail |

**Note on the 18:12 sell trigger:** the 4H trend was up, so under the trend rule that 1m failed-break sell was **not a valid trade**. The zone was a target for longs or a place to manage a trade, not an entry.

## 30 Nov 2026
Zones drawn at 07:38 (`zone_plan_2026-11-30.md`). Checked at 12:01.

| Zone | First touch | Result | Class |
|---|---|---|---|
| Secondary sell 3666.2–3667.2 (27 Nov Asia high, known since 27 Nov 07:00) | 07:15 (high 3666.7, before the drawing, but the level was known) | Fell to 3647.1 at 08:30 (19.1 points); no 15m close above 3667.2. Second approach at 11:01 peaked at 3665.8, 0.4 below the zone, then fell to 3649.7 by 12:01 | pause (missed a reaction by 0.9) |
| Secondary buy 3652.4–3657.5 | 07:30 | Best move 4.6 points (3662.1 at 08:00); 15m close 3651.8 at 09:45 below the zone | fail |
| Secondary buy 3648.1–3651.3 | 08:30 (low 3647.1, a sweep; 15m close back above at 3652.5) | High 3665.8 at 11:01 (14.5 points); being retested at 12:00 | pause; open |
| Other zones | not touched by 12:01 | — | — |

**New York session (12:00–21:00):** see `ny_review_2026-11-30.md`.

| Zone | Touch | Result | Class |
|---|---|---|---|
| Secondary buy 3648.1–3651.3 | 12:00 | 15m close 3644.5 below the zone | fail |
| Secondary buy 3643.8–3647.0 | 12:00 | Sweep to 3641.9, reclaim at 12:15, then stop hit at 13:15 | fail (−1R if traded) |
| Primary buy 3634.1–3641.6 | 12:00 | Rose 12.7 points; invalidated by the 13:30 close at 3630.5 | pause, then fail |
| Secondary buy 3628.0–3631.0 | 13:30 | 13:45 close 3627.0 below the zone | fail |
| Primary buy 3616.1–3627.5 | 13:45 | 14:00 close 3614.8 (written rule: invalid); sweep to 3608.6; reclaim at 14:30; high 3661.1 | rule conflict (+2R under the backtested rule) |
| Primary buy 3604.2–3614.5 | 14:00 | Low 3608.6 inside the zone; rose 46 points | **missed** (outside the ±45 window) |
| Secondary sell 3662.3–3667.2 (14:45 cut) | none | 15:01 high 3661.1, 1.2 below, then fell 23.7 points | near-miss |

## 1 Dec 2026, New York (12:00–21:00 UK) recap
No New York zones were drawn; the live Asia zones expired at 07:00.

**Session:** open 3659.3, high 3677.6 (12:30), low 3596.0 (18:00), close 3609.9. Range 81.6.

**Key sequence:**
- **12:30:** swept the London high (3670.3) to 3677.6, inside the old 3672–3681 resistance. The 15m candle closed at 3665.3.
- **13:00–14:30:** stair-step down to 3626.9.
- **14:45:** spiked to 3654.1.
- **15:00:** fell 34 points (close 3621.3). This was the highest tick count of the day: 27,985.
- **15:15–18:00:** fell to 3596.0, which was above the Asia low of 3587.4.
- **After 18:00:** recovered to 3620.2 by 20:30, then dropped to 3608.9.

**Trend under our rules:** the 4H and 1H both still read "up" through the whole session. The 1H flipped down at 00:00 on 2 Dec; the 4H BOS down came at 02:00 on 2 Dec, below 3587.4.

**Hypothetical application of the 4H zone 3604.2–3608.2:**
- First touch at 15:15.
- Swept to 3597.3.
- The 16:30 15m candle closed back above at 3608.4: that was the trigger.
- Stop 3596.8; the 18:00 low of 3596.0 hit it. **−1R.**

## 9 Dec 2026 morning (zones drawn 05:34)

| Zone | Touch | Result | Class |
|---|---|---|---|
| Green 3749.5–3753.5 | 07:00 (low 3750.0) | Rose 38.6 points to 3788.6 | reaction (target zone; no buy allowed, trend down) |
| Red 3771.6–3775.6 | 07:45 | Void at the 09:00 close (3782.8) | fail |
| Red 3778.6–3782.6 | 09:00 sweep to 3783.8 | 09:15 trigger at 3777.9; stopped at 10:00 (the 09:45 high missed the stop by 0.1) | −1R |
| Red 3788.6–3792.6 | 10:00 (high 3788.6, at the edge) | Fell 19.2 points; no trigger | pause, missed (near-miss pattern) |
| 9 Dec New York: red 3788.6–3792.6 | 14:30 (sweep to 3794.5, bullish close) | No trigger; broken at 15:00 (3807.6) | fail, no trade |
| 9 Dec New York: red 3797.3–3801.3 | 15:00 | Broken | fail, no trade |

## 15 Dec 2026 (New York plan, cut 13:15; reviewed and replaced at 15:00)

| Plan | Zone (core) | Known at | First touch | Result | Class |
|---|---|---|---|---|---|
| NY 13:15 | Primary sell 3716.2–3720.6 | 13:15 | not touched (high 3712.9 at 13:15) | — | untouched |
| NY 13:15 | Primary sells 3736.5+, secondary sell 3728.8 | 13:15 | not touched | — | untouched |
| NY 13:15 | Primary buy 3699.9–3704.4 | 13:15 | 13:30 | 15m close 3675.0 at 13:45, below the void level 3696.4 | fail |
| NY 13:15 | Primary buy 3683.7–3688.2 | 13:15 | 13:45 | Same 13:45 close, below the void level 3680.2. Price reclaimed it by 14:45 | fail |
| NY 13:15 | Primary buy 3673.3–3677.8 (counter-trend) | 13:15 | 13:45 | Low 3672.2 at 14:00 (1.1 below the zone, no 15m close beyond); high 3704.9 by 14:45, 27.1 from the near edge | reaction |
| NY 13:15 | Secondary buy 3660.4–3664.8 | 13:15 | not touched | — | untouched |

## 15 Dec 2026 (second New York set, cut 14:45, drawn 15:00–17:00; reviewed 16 Dec 05:30)

| Plan | Zone (core) | Known at | First touch | Result | Class |
|---|---|---|---|---|---|
| NY 15:00 | Primary sell 3697.1–3701.5 (2.5 above price at the cut) | 14:45 | 15:00 (high 3699.1) | Small pokes above it (3704.2 at 15:45, 3704.3 at 16:15), with 15m closes back inside. Best move below the near edge: 5.5 (low 3691.6 at 16:30). Void after the session: 15m close 3707.8 at 17:30 | fail (range) |
| NY 15:00 | Secondary buy 3690.5–3694.9 (price at it) | 14:45 | at the cut | Traded through repeatedly between 3684 and 3704 | fail (no edge) |
| NY 15:00 | Primary buy 3683.7–3688.2 (counter-trend) | 14:45 | 15:30 (low 3684.0) | Up to 3704.3 by 16:15: 16.1 from the near edge, no 15m close below | pause |
| NY 15:00 | Primary sell 3713.4–3717.8 | 14:45 | 17:45 (after the drawn window) | 18:00 high 3726.7; 15m close 3723.5, just 0.3 above the void level 3723.2; then down to 3711.1 by 19:00 | void (after the window) |
| NY 15:00 | Primary buy 3672.2–3676.7 | 14:45 | 02:00 on 16 Dec (Asia, after the window) | Low 3670.6, no 15m close below 3666.9; up to 3694.7 by 03:00, 18.0 from the near edge | pause (after the window) |
| NY 15:00 | Other zones | 14:45 | not touched in the window | — | untouched |

**Note.**
- From 15:00 to 17:00 price stayed in a 20-point box (3684–3704), between a primary buy and a primary sell. Both edges turned price, but neither move reached the 20-point "reaction" mark.
- 15m tick volume fell from about 8.8k to 2.9k per bar across the window.
- The sell zone sat only 2.5 points above price at the cut, so there was no approach to it.

## 16 Dec 2026 (morning set, cut 06:15, drawn 06:30–17:00; reviewed and replaced at 13:00)

| Plan | Zone (core) | Known at | First touch | Result | Class |
|---|---|---|---|---|---|
| 06:15 | **Primary sell 3682.8–3687.0** (trend-aligned) | 06:15 | 06:30; high 3687.0 at 07:30, exactly the far edge | Low 3648.1 at 09:15, **34.7** from the near edge; no void | **reaction** |
| 06:15 | Primary buy 3673.2–3677.4 (flags: too close, equal lows) | 06:15 | at the cut | Broken in the 07:45–08:15 drop (exact void close not recorded) | fail |
| 06:15 | Secondary buy 3660.1–3664.3 | 06:15 | 08:30 | Best 8.9; void at 10:15 | pause, then void |
| 06:15 | Primary buy 3651.9–3656.1 (counter-trend) | 06:15 | 09:15 | Low 3648.1 (3.8 below the zone, no void); best 13.7 by 13:00 | pause |
| 06:15 | All other sells and the buys 3641.1, 3630.2 | 06:15 | not touched | — | untouched |

**Flag check (tiny sample).** The only zone flagged "too close" and "equal lows" broke. The trend-aligned primary sell gave a 34.7-point reaction.

## 16 Dec 2026 (New York set, cut 13:00; replaced at 13:18)

| Plan | Zone (core) | Known at | First touch | Result | Class |
|---|---|---|---|---|---|
| NY 13:00 | Primary buy 3651.9–3656.1 (price inside at the cut) | 13:00 | at the cut | 13:00 15m candle: low 3634.8, close 3642.1, below the void level 3647.7 | fail |
| NY 13:00 | Primary buy 3647.3–3651.5 (flag: equal lows) | 13:00 | 13:06 | Same close, below the void level 3643.1 | fail |
| NY 13:00 | Primary buy 3641.1–3645.3 (last week's low) | 13:00 | 13:10 | Swept to 3634.8 (6.3 below the zone); 15m close 3642.1, back inside, above the void level 3636.9 | open at replacement |
| NY 13:00 | Sells 3671.7+ and secondary 3658.5 | 13:00 | not touched | — | untouched |

**Move:** 3660 to 3634.8 between 13:00 and 13:10, on 1m volume up to about 5.5× normal, before the 13:30 US retail sales release.

## 16 Dec 2026, second New York set (cut 13:15): check at 13:49 UK

| Plan | Zone (core) | Known at | First touch | Result so far | Class (provisional) |
|---|---|---|---|---|---|
| NY 13:15 | Primary sell 3640.8–3645.0 (last week's low; flag: too close) | 13:15 | 13:15 | High 3648.3 (a 3.3 sweep above the far edge); 15m close 3640.4, back below the zone; low 3625.4 at 13:30, **15.4** from the near edge; no void | pause so far (reaction needs 20) |
| NY 13:15 | Primary buy 3630.7–3634.9 (counter-trend) | 13:15 | 13:30 (retail-sales spike) | Swept to 3625.4 (5.3 below the zone); 15m close 3636.1, back above the zone; not void (void level 3625.9); best 4.6 above the near edge so far | open |

### 16 Dec, check at 15:26 UK (second New York set)
- **Primary sell 3640.8–3645.0:** retested from 13:45 to 15:00.
  - Highs were 3647.1, 3645.0, 3646.2, **3650.0** (14:30), 3649.9 and 3648.3, a run of lower highs after 14:30.
  - No 15m close above the void level 3649.8. The highest close was 3646.4.
  - The 14:30 15m candle swept to 3650.0 and closed at 3637.9, back below the zone, on 15.1k tick volume.
  - Price then fell to 3625.7 (15:15), **15.1** from the near edge.
  - Still valid; best move 15.4. Class: pause, twice.
- **Primary buy 3630.7–3634.9:** retested at 15:00–15:15.
  - Lows 3629.2 and 3625.7; 15m closes 3632.2 and 3631.1 (inside the zone); not void.
  - Lows of 3625.4 (13:30) and 3625.7 (15:15) now form **equal lows**.
