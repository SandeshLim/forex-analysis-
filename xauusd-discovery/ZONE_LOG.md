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
