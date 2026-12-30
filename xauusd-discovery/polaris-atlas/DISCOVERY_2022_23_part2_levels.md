# Polaris Atlas — Discovery part 2: what happens when price reaches a level (2022–2023)

**Status:** discovery only. Same 705,146 one-minute OANDA:XAUUSD bars and 494 complete days as part 1. Code: `atlas_levels.js`.

## What was tested
**Levels (each tested at its first cross only):**
| Family | Levels | Tested during (NY time) |
|---|---|---|
| Asia | ASH, ASL | 02:00–07:00 (pre-London + London) |
| London | LDH, LDL | 07:00–12:00 (pre-NY + NY) |
| Previous day | PDH, PDL | Asia start – 12:00, if not already crossed that day |
| Previous week | PWH, PWL | Asia start – 12:00, if not already crossed that week |

**How price reached the level (event types):**
- **Sweep 1m / 5m / 15m:** the candle containing the first cross closes back inside the level.
- **Break 1m / 5m / 15m:** that candle closes beyond the level.
- **Failed break:** a 1m close beyond, then a 1m close back inside within 15 minutes.
- **Accepted 15 / 60:** a 1m close beyond, with no 1m close back inside for 15 / 60 minutes.
- **Retest:** after a 15-minute acceptance, the first time price comes back to touch the level.

**Outcome:** from the close of the event candle, which comes first within 60 minutes:
- **0.1 ADR back toward the reversal side** (counted as "reversal first"), or
- **0.1 ADR toward continuation.**

0.1 ADR was about **2.5 points** in 2022–23 (median ADR 24.7). Also measured: the move after 5, 15, 30 and 60 minutes.

**Controls:**
1. **Pure chance:** on a random walk, either side is hit first 50% of the time.
2. **Dummy levels:** the same rules applied to arbitrary levels 0.05–0.25 ADR away from each real level (200 random draws). This checks whether any effect belongs to *the level*, or would happen at any price in the same place and time.

40 tests in all (4 families × 10 event types), corrected with Benjamini–Hochberg.

## Headline
> **No level type and no way of reaching it produced a reliable reaction.** Reversal-first rates ranged from 38% to 57% (most within 45–55%), and the dummy levels gave the same. **The best result had q = 0.86**, far from a discovery. Sweeps didn't reverse more than breaks, acceptance didn't continue more than failed breaks, and retests didn't hold more than chance.

## Results: share of events where the reversal came first (real / dummy levels)
| Event | Asia ASH/ASL | London LDH/LDL | Prev. day PDH/PDL | Prev. week PWH/PWL |
|---|---|---|---|---|
| Sweep 1m | 46% / 47% (n 184) | 51% / 52% (287) | 49% / 51% (129) | 50% / 48% (28) |
| Break 1m | 52% / 50% (206) | 54% / 53% (301) | 49% / 52% (173) | 50% / 53% (34) |
| Sweep 5m | 45% / 48% (196) | 50% / 52% (306) | 51% / 48% (121) | 55% / 52% (33) |
| Break 5m | 53% / 49% (193) | 54% / 53% (295) | 47% / 48% (186) | 54% / 50% (28) |
| Sweep 15m | 47% / 46% (186) | 47% / 52% (306) | 53% / 46% (143) | 45% / 42% (31) |
| Break 15m | 48% / 51% (201) | 56% / 53% (296) | 44% / 51% (163) | 52% / 54% (29) |
| Failed break (back inside ≤15 min) | 46% / 49% (266) | 49% / 53% (398) | 53% / 49% (193) | 49% / 56% (45) |
| Accepted 15 min | 46% / 49% (108) | **57% / 49%** (163, p 0.04) | 48% / 53% (102) | 39% / 50% (18) |
| Accepted 60 min | 47% / 46% (59) | 43% / 49% (81) | 44% / 45% (61) | 38% / 48% (8) |
| Retest after acceptance | 46% / 49% (67) | 55% / 49% (112) | 45% / 51% (71) | 45% / 58% (11) |

n is the number of events with a clear first-passage result. The average 60-minute move was within ±2% of ADR for every row except London accepted 60 min (−6% against −3% for dummies).

**The only nominal result:** after NY accepted beyond a London extreme for 15 minutes, the reversal came first 57% of the time against 49% for dummies (p = 0.04). It's not significant after correction (q 0.86), it was similar on both sides (LDH 57%, LDL 57%), and the 60-minute acceptance rows point the other way (43%). It's noted for validation only, not as a finding.

## Could any of this be traded?
**No.** With a 2.5-point target, a 2.5-point stop and your 0.8-point costs, a trade needs to win about **66%** of the time to break even. The best row is 57%, and that one is probably noise.

## What it means (interpretation)
1. **In 2022–23, Polaris levels behaved like any other price.** Once price reaches ASH/ASL, LDH/LDL, PDH/PDL or PWH/PWL, what happens over the next hour is a coin flip, whatever the candle closes did.
2. **"Sweep and reclaim" was no better than "break and go" at these levels.** This fits the earlier gold zone work: sweep + 15m reclaim at *ADR-scaled structural zones* was about breakeven, and touch entries lost.
3. **The levels are still useful as a map.** Part 1 showed that the nearer Asian extreme is very likely to be tested. The levels tell you *where* the action will be, not *which way* it will go.

## Limitations
- The dummy levels sit 0.05–0.25 ADR from the real level. For Asia and London extremes they can only be placed beyond the extreme (inside levels were already traded). So the dummies are a little farther from price than the real levels. This affects which days have events, not the first-passage comparison.
- Each family has up to 2 events per day (high and low); results aren't adjusted for clustering within a day.
- The PW family is small (8–45 events per row).
- Only the first cross of each level is studied. Later touches, tick-volume confirmation and CHoCH/BOS confirmation are still to come.
- No news calendar.

## Next (still discovery)
- CHoCH → LH → BOS confirmation after a sweep, on 1m and 5m.
- Polaris confluence: whether levels that coincide (within your tolerance) react differently.
- Context splits: 4H trend, day of week, ADR used before the event, 2022 against 2023.
