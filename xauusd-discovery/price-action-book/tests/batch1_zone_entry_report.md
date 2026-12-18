# Batch 1 report: zone-entry refinements (Z1–Z5, Z9)

**Protocol:** `batch1_zone_entry_protocol.md` (with amendments A1, A2). **Code:** `batch1_zone_entry_code.js`.
**Status:** discovery done (17 Dec 2026); **validation done and verdicts written (18 Dec 2026)**; **holdout opened once and reported (18 Dec 2026, 07:45–08:00 UK). Batch 1 is closed.**

---

## Part 1: Discovery (OANDA:XAUUSD, 4 Feb – 16 Dec 2026)

**Data:**
- Loaded from the live chart on 17 Dec 2026, 22:40 UK: 4H 20,027 bars (from 2014), 1H 23,454 (from Jan 2023), 15m 20,895 (from 1 Feb 2026), 1m 25,859 (22 Nov – 17 Dec 2026).
- The chart was restored afterwards (1m, autoscale off, studies unchanged).

**Run:**
- Asia, London and NY windows on every weekday. Zones were generated at each cut; there were no errors.
- G1 = primary, trend-aligned zones. 1,976 G1 zone-windows → **472 baseline signals** (15m sweep and reclaim, S1 risk ≤ 0.25 ADR).
- Median risk was 7.0 points (0.067 ADR).
- **Costs included:** Asia 0.8 points, London and NY 0.6 points per round trip.

**Baseline used here:**
- The protocol's baseline is E1/S1/X1, but E1 needs 1m bars, which exist only for the last 3.5 weeks (26 trades).
- So discovery compares most variants against **E2/S1/X1** (entry at the 15m reclaim close). The E1 comparisons use the 1m weeks only.

### 1.1 Does the signal beat the benchmarks? (E2/S1/X1, R per trade after costs)

| Group | n | Win % | Expectancy (R) | 90% CI | Profit factor | Total R | Max drawdown (R) |
|---|---|---|---|---|---|---|---|
| **G1: primary, trend-aligned** | 472 | 39.6 | **+0.033** | −0.065 to +0.131 | 1.05 | +15.5 | 26.9 |
| BM-a: control bands nearby | 1,006 | 33.1 | −0.164 | −0.273 to −0.047 | 0.75 | −164.5 | 187.8 |
| BM-b: random-time trend entries | 4,720 | 28.1 | −0.267 | −0.324 to −0.210 | 0.62 | −1,259 | — |
| G2: primary, counter-trend | 410 | 30.7 | −0.208 | −0.312 to −0.098 | 0.70 | −85.4 | 88.7 |
| G3: secondary | 586 | 36.0 | −0.056 | −0.144 to +0.030 | 0.91 | −32.7 | 54.3 |

**Differences** (day-block bootstrap, 90% CI):

| Comparison | Difference in R |
|---|---|
| G1 − control bands | **+0.05 to +0.33** |
| G1 − random trend entries | **+0.20 to +0.40** |
| G1 − counter-trend primary | **+0.08 to +0.39** |

**Reading:**
- The zone + trend + sweep-and-reclaim combination does clearly better than the same rule on arbitrary nearby bands, than random entries in the trend direction, and than counter-trend zones.
- **But its own expectancy is only just above zero** (+0.03 R), and **at double costs it turns negative (−0.06 R).**
- In absolute terms there is no demonstrated edge yet.
- Context for gold: random entries in the 4H trend direction lose heavily intraday (−0.27 R). Simply following the trend at random times is not an edge here.

**Splits for G1:**
- **By session:**
  - Asia: n 185, −0.04 R (control −0.29).
  - London: n 117, +0.01 R (control −0.32).
  - **NY: n 170, +0.13 R** (control +0.07).
- **By side:** buys −0.01 R, sells +0.07 R.
- **By month (total R):** Feb +11.6, Mar +10.1, Apr −19.9, May +14.7, Jun +6.4, Jul −3.1, Aug −8.9, Sep +9.3, Oct −14.1, Nov +5.9, Dec +3.6. It's unstable.

**Zone touches alone:**
- On the first touch of the near edge, G1 zones gave a ≥ 20% ADR reaction 41.2% of the time. Control bands gave 40.5%.
- **The zone location by itself did not produce more reactions than nearby bands.** The difference only appears once the sweep-and-reclaim trigger is added.

### 1.2 Z1 / Z3: entry timing and the 1m confirmation

| Comparison (same signals) | n | Variant | Baseline | Difference, 90% CI |
|---|---|---|---|---|
| **E4 stop entry beyond the reclaim bar** vs E2 | 278 | +0.037 | +0.431 | **−0.50 to −0.29** |
| **E2 (15m close only) vs E1 (current 1m rule)** | 26 | +0.369 | +0.080 | **+0.06 to +0.56** |
| E3 (early 1m entry) vs E1 | 26 | +0.066 | +0.080 | −0.65 to +0.51 |

- **E4** (the book's standard stop entry) fills on only 278 of 472 signals, at a worse price. On the signals where it fills, the plain 15m-close entry did far better. It is clearly worse in discovery.
- **E1 vs E2:** the 1m confirmation did *worse* than entering at the 15m reclaim close, on the 26 signals where both could be computed. This is the book's ch 8 and ch 16 prediction, but **n = 26 is too small** for a verdict.
- **E3** over all its signals (n 46, which includes 15 sweeps that never reclaimed on 15m): −0.256 R. Entering before the 15m close loses.

### 1.3 Z2: stops (with E2 and X1)

| Variant | n | Expectancy | Difference vs S1, 90% CI |
|---|---|---|---|
| S1: sweep extreme (current) | 472 | +0.033 | — |
| S3: far side of the reclaim bar | 472 | +0.033 | −0.03 to +0.03 (identical on 438/472, because the sweep extreme is usually inside the reclaim bar) |
| S4: fixed 0.15 × ADR | 472 | +0.076 | −0.07 to +0.16 |
| S2: 1m higher low (with E1) | 26 | +0.043 vs +0.080 | −0.62 to +0.43 |

No stop variant is distinguishable from the current one.

### 1.4 Z9: exits (with E2 and S1)

| Variant | Expectancy | Win % | Difference vs X1, 90% CI |
|---|---|---|---|
| X1: 2R target (current) | +0.033 | 39.6 | — |
| X2: half at 2R + 15m swing trail | +0.045 | 39.0 | −0.06 to +0.09 |
| **X3: half at 1R, then breakeven** | **−0.050** | 50.2 | **−0.13 to −0.04** |
| X4: no target (8h time stop) | +0.002 | 21.0 | −0.19 to +0.14 |

- **Taking half at 1R and moving to breakeven is clearly worse.** It wins more often but gives up more R. This is the book's ch 18 point about the trader's equation.
- The trail and the no-target exits are not different from 2R.

### 1.5 Z4: second sweep

| Signal | n | Win % | Expectancy | 90% CI |
|---|---|---|---|---|
| First sweep and reclaim | 472 | 39.6 | +0.033 | −0.062 to +0.135 |
| **Second sweep** beyond the first extreme, then a reclaim (Z4a) | 153 | 34.0 | **−0.093** | −0.256 to +0.076 |
| Second sweep after the first trade was stopped (Z4b) | 121 | 31.4 | −0.152 | — |

- **The book's prediction (second signals better) is not seen in discovery.** The second sweep did worse.
- On zones that produced a second sweep, the first trade had already averaged −0.49 R. These are zones that were failing.

### 1.6 Z5: approach speed into the zone (G1 first touches, n 844)

The tercile cut points, fixed from discovery and frozen for validation and holdout:
- **A1** (largest 15m body in the last 3 bars / ATR15): 1.000 and 1.741.
- **A2** (net 4-bar move into the zone / ATR15): 1.020 and 2.374.

| Tercile | A1 reaction / fail | A1 trade expectancy | A2 reaction / fail | A2 trade expectancy |
|---|---|---|---|---|
| Slow | 44.1% / 26.7% | +0.011 (n 170) | **51.6% / 21.0%** | +0.051 (n 162) |
| Middle | 43.1% / 21.4% | +0.087 (n 170) | 40.6% / 24.2% | +0.126 (n 174) |
| Fast | 36.5% / 33.7% | −0.009 (n 132) | **31.6% / 36.5%** | −0.108 (n 136) |

- On control bands, reaction rates are flat across A1 terciles (41% / 39% / 42%).
- **This is the opposite of the book's vacuum-effect prediction.** On gold zones, fast approaches reacted *less* and failed *more*. Slow approaches reacted most.
- If it holds up in validation, it's a usable filter: skip zones approached with a large net move of more than about 2.4 × ATR15 in 4 bars.

### 1.7 Full grid (exploratory only, no variant selected from it)

| Combination (entry/stop/exit) | n | Expectancy |
|---|---|---|
| E2/S1/X1 | 472 | +0.033 |
| E2/S1/X2 | 472 | +0.045 |
| E2/S1/X3 | 472 | −0.050 |
| E2/S1/X4 | 472 | +0.002 |
| E2/S3/X1 | 472 | +0.033 |
| E2/S3/X2 | 472 | +0.050 |
| E2/S3/X3 | 472 | −0.068 |
| E2/S3/X4 | 472 | +0.012 |
| E2/S4/X1 | 472 | +0.076 |
| E2/S4/X2 | 472 | +0.068 |
| E2/S4/X3 | 472 | +0.053 |
| E2/S4/X4 | 472 | +0.055 |
| E4/S1/X1 | 278 | +0.037 |
| E4/S1/X2 | 278 | +0.028 |
| E4/S1/X3 | 278 | +0.012 |
| E4/S1/X4 | 278 | +0.018 |
| E4/S3/X1 | 278 | +0.022 |
| E4/S3/X2 | 278 | +0.020 |
| E4/S3/X3 | 278 | −0.005 |
| E4/S3/X4 | 278 | +0.012 |
| E4/S4/X1 | 278 | +0.044 |
| E4/S4/X2 | 278 | +0.028 |
| E4/S4/X3 | 278 | −0.010 |
| E4/S4/X4 | 278 | −0.004 |

No combination exceeds +0.08 R per trade before allowing for multiple testing.

### 1.8 What discovery suggests (to be confirmed or rejected in validation)
1. **Relative edge, weak absolute edge.** The zone-method signal beats every benchmark, but only breaks even after costs. **It is not yet a proven money-maker.**
2. **Keep waiting for the 15m close.**
   - Early 1m entries (E3) and stop entries beyond the reclaim bar (E4) were worse.
   - The extra 1m confirmation step (E1) may hurt. Discovery has only 26 trades on this, so validation decides.
3. **Don't take half at 1R and move to breakeven.** It was clearly worse.
4. **Second sweeps were not better.**
5. **Fast approaches into zones did worse** (the opposite of the book). This is a candidate filter.
6. **NY was the only session with a positive expectancy** (+0.13 R), Asia the weakest.

---

## Part 2: Validation (6 Bar Replay windows, 2023–24): run 18 Dec 2026, 07:30–07:50 UK

**Data:**
- Six replay windows, each with its replay point on the Friday 20:50 UTC that falls 18 days after the listed start Monday (amendment A1).
- **1m coverage per window:**

  | Window | 1m coverage |
  |---|---|
  | V1 | 26 Mar – 21 Apr 2023 |
  | V2 | 2 Jul – 21 Jul 2023 |
  | V3 | 29 Oct – 17 Nov 2023 |
  | V4 | 3 Dec – 29 Dec 2023 |
  | V5 | 11 Feb – 1 Mar 2024 |
  | V6 | 4 Aug – 23 Aug 2024 |

- Each window also loaded about 21k 15m bars, 21–25k 1H bars and 20–21k 4H bars of context.
- One 1H load stalled at 908 bars (V5). It was reloaded to 24,651 bars before the run.
- The chart was restored afterwards: replay off, live 1m, autoscale off, studies unchanged.

**Run:** the same code and parameters as discovery, with no changes. The Z5 cut points were the frozen discovery values. There were 190 G1 baseline signals (V1 36, V2 33, V3 26, V4 21, V5 33, V6 41), and 151 of them had the E1 (1m-confirmation) entry.

**Context:**
- In 2023–24 gold's median ADR was **29 points** (vs 104 in the 2026 discovery), and the median risk was **1.9 points** (vs 7.0).
- The pre-registered costs (0.6/0.8 points) are therefore about 30% of a typical risk in validation, against about 9% in discovery.
- **Results under the protocol's costs are the official ones.** Gross and ADR-scaled costs are shown below as exploratory context only.

### 2.1 Baseline and benchmarks
| Group (E2/S1/X1 unless stated) | n | Win % | Expectancy (R, protocol costs) | Gross (no costs) | Costs scaled to ADR (exploratory) |
|---|---|---|---|---|---|
| **G1** | 190 | 33.7 | **−0.286** | +0.023 | −0.095 |
| G1 with the E1 entry (the current live rule) | 151 | — | **−0.220** | — | — |
| Control bands (BM-a) | 422 | 32.2 | −0.344 | −0.064 | −0.172 |
| Random trend entries (BM-b) | 1,900 | — | −0.401 | — | — |
| G2: counter-trend primary | 149 | — | −0.403 | — | — |
| G3: secondary | 157 | — | −0.368 | — | — |

- **G1 by window:** V1 −0.28, V2 −0.38, V3 −0.01, V4 +0.06, V5 −0.37, V6 −0.49.
- **G1 by session:** Asia −0.25, London −0.28, NY −0.31. **NY's lead in discovery did not repeat.**
- **G1 by side:** buys −0.21, sells −0.40.
- **Touch reactions (≥ 20% ADR):** G1 43.2% vs control bands 41.5%, the same pattern as discovery.

### 2.2 The 13 pre-registered comparisons
Day-block bootstrap, 10,000 resamples. Holm correction at family α = 0.10.

| # | Comparison | n | Variant | Reference | Difference | 90% CI | p | Holm |
|---|---|---|---|---|---|---|---|---|
| 1 | G1 vs control bands | 190 / 422 | −0.286 | −0.344 | +0.058 | −0.110 to +0.226 | 0.56 | – |
| 2 | G1 vs random trend entries | 190 / 1,900 | −0.286 | −0.401 | +0.115 | +0.005 to +0.229 | 0.09 | – |
| 3 | E2 vs E1 (Z3) | 151 | −0.154 | −0.220 | +0.066 | −0.006 to +0.139 | 0.13 | – |
| 4 | E3 vs E1 | 151 | −0.095 | −0.220 | +0.125 | −0.037 to +0.273 | 0.21 | – |
| 5 | E4 vs E1 (Z1) | 97 | −0.105 | −0.061 | −0.044 | −0.131 to +0.043 | 0.41 | – |
| 6 | S3 vs S1 | 151 | −0.237 | −0.220 | −0.018 | −0.054 to +0.016 | 0.43 | – |
| 7 | S4 vs S1 | 151 | −0.066 | −0.220 | +0.154 | +0.037 to +0.270 | 0.027 | – |
| 8 | **S2 vs S1** (Z2) | 151 | **−0.598** | −0.220 | **−0.378** | −0.531 to −0.230 | <0.001 | **pass** |
| 9 | X2 vs X1 | 151 | −0.237 | −0.220 | −0.017 | −0.073 to +0.044 | 0.62 | – |
| 10 | X3 vs X1 | 151 | −0.263 | −0.220 | −0.043 | −0.119 to +0.031 | 0.34 | – |
| 11 | X4 vs X1 (Z9) | 151 | −0.127 | −0.220 | +0.093 | −0.089 to +0.301 | 0.44 | – |
| 12 | Second vs first sweep (Z4a) | 60 / 190 | −0.366 | −0.286 | −0.080 | −0.336 to +0.185 | 0.60 | – |
| 13 | Fast vs slow approach (A1 tercile), reaction rate (Z5) | 145 / 101 | 45.5% | 41.6% | +3.9 pts | −6.9 to +14.8 | 0.55 | – |

- Comparisons 1–2 use E2/S1/X1, so they're consistent with discovery and with BM-b, which only exists for E2.
- Comparisons 3–11 hold everything else at the protocol baseline E1/S1/X1.
- **Secondary E2-based versions** (exploratory):

  | Variant | Expectancy |
  |---|---|
  | E2/S1/X2 | −0.312 |
  | E2/S1/X3 | −0.314 |
  | E2/S1/X4 | −0.254 |
  | E2/S4/X1 | −0.146 |
  | E4/S1/X1 (all fills) | −0.161 |
  | E3, all early entries | −0.321 (n 239) |

- **Second sweep after the first trade was stopped (Z4b):** n 53, −0.452.
- **Z5 by A2 tercile (validation):**

  | Tercile | Reaction rate |
  |---|---|
  | Slow | 57.1% |
  | Middle | 34.5% |
  | Fast | 40.7% |

  Slow-approach zones again reacted most, but fast ones were not the worst, so the pattern is not monotonic.

### 2.3 Verdicts (criteria: same sign in discovery and validation; Holm-adjusted significance in validation; the variant's own validation expectancy > 0; n ≥ 30; holdout same sign)

| Question | Verdict | Why |
|---|---|---|
| **The baseline signal itself** (zone + trend + sweep-and-reclaim) | **Not supported as profitable** | Validation expectancy is −0.29 R (−0.22 R with the live E1 entry) after costs; gross it's only +0.02 R. It still does better than random trend entries (+0.115, unadjusted CI above 0) and control bands (+0.058, not significant), but **the zone method has no demonstrated edge out of sample**. |
| Z1: entry timing (E4 stop entry, E3 early entry) | **Not supported** | E4 was worse in discovery but not different in validation. E3 lost in both on its full signal set. |
| Z3: 1m confirmation (E1 vs E2) | **Not supported (suggestive against E1)** | E2 beat E1 in both splits (+0.29 on 26 trades; +0.07 on 151, p = 0.13). The extra 1m step hasn't been shown to help. |
| Z2: stops | **S2 (1m swing stop) rejected; it's worse.** S3 no different. **S4 suggestive** | S2 is much worse (−0.38 R, passes Holm; same sign in discovery). S4 (fixed 0.15 ADR) beat S1 in both splits (+0.04, +0.15, p = 0.027) but fails Holm, and its own expectancy is negative. Part of S4's gain is likely **cost dilution** (a wider stop makes the fixed cost a smaller share of R). |
| Z9: exits | **Not supported** | X3 (half at 1R + breakeven) was worse in both splits (significant in discovery only). X2 and X4 no different. |
| Z4: second sweep | **Not supported (the opposite tendency)** | Worse than the first sweep in both splits (−0.13, −0.08). The book's "second signals are better" isn't seen on gold zones. |
| Z5: fast approach → more reversals | **Not supported** | Discovery showed the opposite (fast was worse). Validation showed fast slightly better. Inconsistent. |

**Holdout:** not opened yet. No variant passed validation, so there's nothing to confirm for Z1–Z5 and Z9. A holdout run would still be informative for one question: **does the baseline zone signal have any edge at all?** We will run it only if the user asks, with the same code and costs, and report it once.

### 2.4 What this means for live use
1. **Treat the zones as a map, not an edge.** Over 662 out-of-sample and in-sample signals, the sweep-and-reclaim rule broke even in 2026 (+0.03 R) and lost in 2023–24 (−0.29 R under the pre-registered costs; −0.10 R even with costs scaled down to the lower prices then). Its advantage over random levels is small and not significant out of sample.
2. **Don't use a stop at the 1m higher low or lower high (S2).** It was clearly worse.
3. **The 1m confirmation step hasn't earned its place.** Entering at the 15m close did as well or better in both splits. That isn't a "supported" change, but there's no evidence for keeping the extra step either.
4. **Don't take half at 1R and move to breakeven**, and **don't treat a second sweep as a better setup.**
5. **Costs dominate small stops.** With gold's 2023–24 ranges, a 2-point stop against a 0.6-point cost can't work. Any future rule should set the minimum stop as a share of ADR, and costs should be measured from the user's actual broker spreads. This becomes a new protocol item, not an amendment, because it was found after seeing results.
6. **No live rule changes** under the protocol's policy (no "supported" improvement). The S2 rejection doesn't affect the live rule, which already uses S1.
## Part 3: Holdout (6 Bar Replay windows, 2019–21): opened once, 18 Dec 2026

**Order of events:** the validation verdicts were committed first (commit e84f76f). The user then approved the holdout run.

**Data:**

| Window | 1m coverage | Note |
|---|---|---|
| H1 | 24 Mar – 18 Apr 2019 | Replay point fell on Good Friday, so the last bar is Thu 18 Apr |
| H2 | 9 Jun – 28 Jun 2019 | |
| H3 | 19 Apr – 8 May 2020 | |
| H4 | 28 Jun – 17 Jul 2020 | |
| H5 | 9 Aug – 28 Aug 2020 | |
| H6 | 8 Aug – 27 Aug 2021 | |

- Context per window: 15m about 20–21.6k bars, 1H 20.6–25.7k, 4H 20.3–21.2k.
- The chart was restored afterwards: replay off, live 1m, autoscale off, studies unchanged.
- Same code, parameters and frozen Z5 cut points. No errors.
- Median ADR 25.9 points; median risk 1.88 points.

### 3.1 Baseline
| Group | n | Win % | Expectancy (R, protocol costs) | 90% CI | PF |
|---|---|---|---|---|---|
| **G1, E2/S1/X1** | 198 | 34.3 | **−0.254** | −0.374 to −0.126 | 0.60 |
| G1, E1/S1/X1 (the live rule) | 164 | 32.3 | **−0.277** | −0.411 to −0.136 | 0.57 |
| Control bands | 436 | 41.5 | −0.127 | −0.294 to +0.050 | 0.78 |
| Random trend entries | — | — | −0.450 | — | — |

- **Exploratory:** G1 gross +0.044; with costs scaled to ADR −0.052. Control bands gross +0.221.
- **By window:** H1 −0.29, H2 −0.05, H3 −0.40, H4 −0.26, H5 +0.15, H6 −0.54.
- **By session:** Asia −0.44, London −0.38, NY −0.07.
- **Touch reactions (≥ 20% ADR):** G1 45.8% vs control bands 48.8%.

**In the holdout, the primary trend-aligned zones did *worse* than nearby arbitrary bands.** They only beat random trend entries.

### 3.2 Same-sign check for each comparison (holdout difference)
| # | Comparison | Discovery | Validation | Holdout | Consistent? |
|---|---|---|---|---|---|
| 1 | G1 − control bands | +0.20 | +0.06 | **−0.13** | No |
| 2 | G1 − random trend entries | +0.30 | +0.12 | +0.20 | Yes |
| 3 | E2 − E1 (drop the 1m confirmation) | +0.29 (n 26) | +0.07 | **+0.17** | Yes |
| 4 | E3 − E1 | −0.01 | +0.13 | +0.24 | No |
| 5 | E4 − E1 | (E4 < E2 by 0.39) | −0.04 | **−0.29** | Yes (E4 worse) |
| 6 | S3 − S1 | 0.00 | −0.02 | −0.05 | No difference |
| 7 | S4 − S1 | +0.04 | +0.15 | +0.08 | Yes |
| 8 | **S2 − S1** | −0.04 (n 26) | **−0.38 (Holm pass)** | **−0.26** | **Yes: confirmed** |
| 9 | X2 − X1 | +0.01 | −0.02 | +0.02 | No difference |
| 10 | X3 − X1 | −0.08 | −0.04 | 0.00 | Mostly negative |
| 11 | X4 − X1 | −0.03 | +0.09 | +0.10 | No |
| 12 | Second − first sweep | −0.13 | −0.08 | **−0.15** | **Yes (second worse)** |
| 13 | Fast − slow approach, reaction rate | −7.6 pts | +3.9 pts | −20.1 pts | No |

## Final verdicts for Batch 1

| Question | Final verdict |
|---|---|
| **Is the zone-method signal (primary, trend-aligned zone + sweep and 15m reclaim) profitable?** | **No.** +0.03 R in 2026, −0.29 R in 2023–24, −0.25 R in 2019–21, under the pre-registered costs. Even gross it's only +0.02 to +0.16 R. It **does not beat arbitrary nearby bands consistently** (it was worse in the holdout). The consistent result is only that it beats random entries in the trend direction. |
| Z3: 1m confirmation | **Not supported as useful.** Entering at the 15m reclaim close did better than the 1m-confirmed entry in all three splits (+0.29, +0.07, +0.17). It failed the strict multiple-testing threshold in validation, so this is "suggestive", but there's no evidence for the 1m step. |
| Z2: stops | **The 1m swing stop (S2) is rejected (confirmed worse in every split).** The fixed 0.15 ADR stop (S4) was better in every split but never significant, and is probably partly cost dilution. Reclaim-bar stop = sweep stop. |
| Z1: entry timing | **The stop entry beyond the reclaim bar (E4) is worse** (every split). The early 1m entry (E3) is inconsistent. |
| Z9: exits | No exit beat the 2R target consistently. Half at 1R + breakeven was never better. |
| Z4: second sweep | **Rejected, and the opposite of the book:** second sweeps did worse than first sweeps in every split. |
| Z5: approach speed | **Not supported** (inconsistent sign across splits). |

**What changes in practice (written into ZONE_METHOD.md as an evidence note, not as rule changes, per protocol policy):**
- The zones are a **map of likely reaction areas, not a trading edge**. Their reaction rate on first touch equals that of arbitrary nearby bands in every split (41/41%, 43/42%, 46/49%).
- If the user keeps trading from them:
  - enter at the 15m close (the 1m step adds nothing);
  - never put the stop at the 1m higher low or lower high;
  - don't treat second sweeps as better;
  - keep the size small, because there's no proven edge.
- **Costs and tiny stops kill this setup** whenever gold's daily range is small. Future protocols will require a minimum stop as a share of ADR and use the user's real spreads.
