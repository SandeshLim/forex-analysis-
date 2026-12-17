# Batch 1 report: zone-entry refinements (Z1–Z5, Z9)

**Protocol:** `batch1_zone_entry_protocol.md` (with amendments A1, A2). **Code:** `batch1_zone_entry_code.js`.
**Status:** discovery done (17 Dec 2026). Validation and holdout still to run. **No verdicts yet.** Discovery is already-seen data, so nothing below changes a live rule on its own.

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

## Part 2: Validation (6 Bar Replay windows, 2023–24): pending
## Part 3: Holdout (6 windows, 2019–21): pending, opened only after the validation verdicts are committed
