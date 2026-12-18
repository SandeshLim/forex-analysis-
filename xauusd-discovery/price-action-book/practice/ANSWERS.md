# Answer key for `PROGRAMME.md`

Source: the OANDA:XAUUSD 15m data and the Phase 8 signal run (`../tests/phase8_combo_report.md`). Times are UK. Prices are OANDA bid, so they may differ by a few tenths from your feed.

## Drill 1A: the weekly prior
The prior: a top-quarter close (≥ 0.75) → PWH; a bottom-quarter close (≤ 0.25) → PWL. "First break" is the 15m bar that first traded beyond the level.

| # | Week of | Last week's close position | PWH | PWL | What happened | Prior right? |
|---|---|---|---|---|---|---|
| 1 | 9 Feb | 0.82 (top) | 5091.9 | 4402.4 | PWH broken Wed 11 Feb 10:30. PWL not | ✓ |
| 2 | 2 Mar | 0.99 (top) | 5281.2 | 5093.2 | PWH broken at the open, Sun 1 Mar 23:00. **PWL also broken**, Tue 3 Mar 11:30 | ✓ (both sides went) |
| 3 | 23 Mar | 0.04 (bottom) | 5044.9 | 4477.5 | PWL broken at the open, Sun 22 Mar 22:00 | ✓ |
| 4 | 20 Apr | 0.76 (top) | 4891.5 | 4644.5 | Neither side broken | ✗ |
| 5 | 18 May | 0.11 (bottom) | 4773.6 | 4511.0 | PWL broken Mon 18 May 01:30 | ✓ |
| 6 | 8 Jun | 0.07 (bottom) | 4546.3 | 4311.9 | PWL broken at the open, Sun 7 Jun 23:00 | ✓ |
| 7 | 6 Jul | 0.92 (top) | 4195.5 | 3942.1 | PWH broken Mon 6 Jul 00:15 | ✓ |
| 8 | 24 Aug | 0.91 (top) | 4632.1 | 4324.7 | PWH broken Mon 24 Aug 01:00 | ✓ |
| 9 | 21 Sep | 0.87 (top) | 4399.7 | 4235.2 | Neither side broken | ✗ |
| 10 | 12 Oct | 0.91 (top) | 4207.5 | 4066.5 | PWH broken Mon 12 Oct 01:00 | ✓ |
| 11 | 2 Nov | 0.03 (bottom) | 4082.8 | 3870.3 | **PWH** broken Thu 5 Nov 00:30; PWL not | ✗ |
| 12 | 23 Nov | 0.09 (bottom) | 3901.4 | 3503.0 | PWL broken Wed 25 Nov 11:45 | ✓ |

**Score: 9 of 12.**
- 7 of the 9 hits came in the first hours of the week (Sunday open to Monday 01:30), which matches "about half on Monday, often at the open".
- Two misses were weeks where nothing broke.
- The lesson: the prior tells you which side is *likely*. It doesn't promise a break, and it is no entry signal.

## Drill 2B: the 12 NY setups
**Conventions:**
- "Signal bar" = the 15m bar that closed back inside the zone after the sweep; it is given by its opening time.
- **Entry is at its close, 15 minutes later.**
- Stop = entry ∓ 0.15 × ADR. Target = entry ± 0.30 × ADR (2R).
- Result after 0.6 points of cost. A time exit comes 8 hours after entry.
- "Zone" = the lower edge of the zone's core, from the method.
- Every one of these was a trend-aligned primary zone, in the NY session, and not against the weekly prior.

| # | Date | Signal bar | Side | Zone near | Entry | Stop | Target | Result |
|---|---|---|---|---|---|---|---|---|
| 1 | Thu 19 Feb | 15:30 | SELL | 5015.7 | 5015.4 | 5052.4 | 4941.6 | **+0.49R** (time exit) |
| 2 | Mon 9 Mar | 14:45 | SELL | 5115.2 | 5094.1 | 5115.1 | 5052.1 | −1R (stopped) |
| 3 | Mon 30 Mar | 15:15 | BUY | 4514.8 | 4519.2 | 4491.7 | 4574.1 | −0.17R (time exit) |
| 4 | Tue 14 Apr | 14:30 | SELL | 4799.3 | 4793.2 | 4815.6 | 4748.3 | −1R |
| 5 | Tue 5 May | 14:00 | SELL | 4580.5 | 4578.8 | 4593.8 | 4548.7 | **+1.32R** (time exit) |
| 6 | Fri 12 Jun | 16:30 | SELL | 4223.2 | 4211.1 | 4228.5 | 4176.4 | −1R |
| 7 | Wed 8 Jul | 15:00 | BUY | 4057.4 | 4057.5 | 4041.7 | 4089.0 | −1R |
| 8 | Tue 28 Jul | 15:15 | BUY | 4014.3 | 4022.5 | 4010.1 | 4047.3 | −0.16R (time exit) |
| 9 | Thu 13 Aug | 15:00 | BUY | 4367.1 | 4371.0 | 4357.4 | 4398.3 | −1R |
| 10 | Fri 18 Sep | 13:30 | BUY | 4361.4 | 4369.2 | 4353.4 | 4400.9 | −1R |
| 11 | Tue 20 Oct | 14:45 | SELL | 4133.0 | 4127.7 | 4138.1 | 4106.8 | −1R |
| 12 | Tue 17 Nov | 14:45 | SELL | 3874.1 | 3859.5 | 3873.8 | 3830.9 | −1R |

**Total: −6.5R over 12.**
- This evenly spaced sample is worse than the full set. Over all 137 qualifying 2026 signals: 42% winners, +0.04R on average, and a longest losing run of 14.
- If your zone map differs from the method's, your signal may differ too. Score the drill on the rules (bar, direction, entry/stop/target arithmetic), not on matching the zone exactly.
