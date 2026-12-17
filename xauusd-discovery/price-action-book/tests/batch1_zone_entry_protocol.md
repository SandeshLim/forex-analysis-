# Batch 1 protocol: zone-entry refinements (Z1, Z2, Z3, Z4, Z5, Z9)

**Status: pre-registered, 17 Dec 2026 22:30 UK. Frozen on commit.**
- Changes after this point go in the **Amendments** log at the bottom, with the date and the reason, **before** any affected result is looked at.
- No results have been computed for any part of this protocol.

**Source hypotheses:** `SYNTHESIS.md` Tier A (Z1–Z5, Z9).
**Book basis:**
- ch 8: wait for the bar to close; lower timeframes stop you out more;
- ch 10 and ch 17: second signals;
- ch 15, 18, 21: the vacuum effect;
- ch 16: don't trade the 1m;
- ch 18: exits and the trader's equation.

**Instrument:** OANDA:XAUUSD only. All times are UK (Europe/London). No real trades; this is research only.

## 1. Questions
| ID | Question | Book prediction |
|---|---|---|
| **Z1** | Does the entry *timing* matter? (early 1m entry vs the 15m reclaim close vs a stop entry beyond the reclaim bar) | Waiting for the close is better |
| **Z3** | Does the 1m higher-low / lower-high confirmation add expectancy over the plain 15m reclaim entry? | No; it adds noise and missed trades |
| **Z2** | Which stop works best? (sweep extreme, 1m swing, far side of the reclaim bar, fixed money stop) | Wider structural stops beat tight lower-timeframe stops |
| **Z9** | Which exit works best on the same entries? | Hold for ≥ 2R; partial at 2R + trail |
| **Z4** | Is a **second** sweep beyond the first sweep's extreme, then a reclaim, better than the first sweep-and-reclaim? | Yes |
| **Z5** | Do zones approached **fast** (large bars) reverse more often than zones approached slowly? | Yes (the vacuum effect) |

## 2. Signal generator (fixed)
### 2.1 Zones
- **Method:** zone method v2 exactly as in `../../ZONE_METHOD.md`, with all point values scaled by ADR as in the zone skill:
  - swing band depth 3% ADR; extreme/round-number band ±0.5%; merge gap 1%; maximum zone 12%;
  - keep zones within ±45% of price; core 4%;
  - void = a 15m close beyond the far edge by 0.6 × ATR15.
- **Sources and weights:**
  - 4H swing 3; 1H swing 2; 1H base 2 (0 if touched ≥ 2 times); 15m base 1; flip;
  - session extremes of the last 3 days 1; round 50s 1.
- **Primary** = score ≥ 4, at least one 4H or 1H source, and at least 2 sources. Everything else is secondary.
- **ADR** = mean high–low of the last 14 completed trading days (a trading day ends at 17:00 New York time), fixed at the cut. **ATR15** = 14-bar ATR on 15m at the cut.
- **Trend** = the latest 4H BOS at the cut.
- **Cut times and live windows:**

  | Session | Cut (bars closed at or before) | Zone live window |
  |---|---|---|
  | Asia | 23:45 | 00:00–07:00 |
  | London | 07:45 | 08:00–12:00 |
  | New York | 12:45 | 13:00–17:00 |

- A zone can only produce a signal inside its live window. Trades can run past the window (see the exits).
- **Groups:**
  - **G1** = primary and trend-aligned (buy zones below price in a 4H up-trend, sell zones above price in a down-trend). **This is the test set.**
  - **G2** = primary, counter-trend.
  - **G3** = secondary.
  - G2 and G3 are reported only, as negative controls.

### 2.2 Sweep and reclaim (the base signal S0)
Written for a buy zone; sell zones are the mirror image.
1. **Sweep:** a 15m bar trades below the zone's low (the far edge) by at least one tick.
2. **Reclaim:** within the 8 bars of 15m starting with the sweep bar, a 15m bar **closes back above the zone's low**.
   - The sweep extreme is the lowest low from the sweep bar to the reclaim bar.
3. **Void:** if any 15m bar before the reclaim closes more than 0.6 × ATR15 below the zone low, the zone is dead for that window. No signal.
4. **First signal only** per zone per window for the base set. Second sweeps are handled in Z4.
5. If the stop distance (variant S1) is greater than 0.25 × ADR, there's no trade. This is logged, and applies to every variant so they share the same signal set.

## 3. Variants
Each question is answered **one factor at a time**: the other factors are held at the baseline.
**Baseline = E1 / S1 / X1**, which is our current live rule.

### Entries
- **E1 (baseline, current live rule).** After the reclaim close, on 1m, wait for a higher low above the sweep extreme, then a 1m close above the high of the 1m bar that made the sweep extreme. Enter at that close. It must happen within 60 minutes of the reclaim close, otherwise there's no trade.
- **E2 (15m only).** Enter at the 15m reclaim close.
- **E3 (early).** Enter at the first **1m** close back above the zone low after the sweep, without waiting for the 15m close.
  - The trade stays open even if that 15m bar closes back below.
  - If the 15m bar never reclaims, E3 still traded and counts, because that is the cost of entering early.
  - So E3's signal set **includes** sweeps that never reclaim, logged separately.
- **E4 (stop entry, the book's standard).** A buy stop one tick above the 15m reclaim bar's high, live for the next 2 bars of 15m. Cancel if not filled.

### Stops
All stops are offset by 0.5% ADR beyond the reference.
- **S1 (baseline):** beyond the sweep extreme.
- **S2:** beyond the 1m higher-low extreme. Only defined with E1.
- **S3:** beyond the far side of the 15m reclaim bar.
- **S4:** a fixed money stop at 0.15 × ADR from the entry.

### Exits
Every exit also has an **8-hour time stop** (close at market).
- **X1 (baseline):** take-profit at 2R.
- **X2:** half at 2R, then trail the rest beyond the most recent confirmed 15m swing (2-bar pivot) on the trade's side.
- **X3:** half at 1R, then the stop moves to breakeven, rest at 2R.
- **X4:** no target; stop or time stop only.

### Z4: second sweep
- **Second-sweep signal:** within the same live window, after a first sweep and reclaim on the zone, price trades below the **first sweep's extreme**, then a 15m close back above the zone low within 8 bars. Same void rule.
- It is evaluated with E2/S1/X1 and with E1/S1/X1, with the stop beyond the *second* sweep extreme.
- **Z4a** = any second sweep. **Z4b** = second sweeps where the first-sweep baseline trade had already been stopped out (the "failed failure").
- **Comparison:** first-sweep signals vs second-sweep signals.

### Z5: approach speed
- Measured on the **first touch** of the zone's near edge in the live window.
  - **A1** = the largest 15m body among the 3 bars up to and including the touch bar, divided by ATR15.
  - **A2** = the net move over the 4 bars of 15m up to the touch, divided by ATR15.
- Terciles of A1 (primary) and A2 (secondary). The cut points are fixed **from discovery data only**, then frozen for validation and holdout.
- **Outcomes:**
  - (i) the baseline trade result for zones that produce a signal;
  - (ii) for **all** first touches, the reaction class from the zone method:
    - reaction = ≥ 20% ADR move away from the near edge before a void;
    - pause = 8–20%;
    - fail = < 8%.
  - Outcome (ii) gives a larger sample.
- **Prediction tested:** top tercile > bottom tercile on both outcomes.

## 4. Costs and fills
- **Round-trip cost** (spread + slippage) **in price points**: Asia 0.80, London and NY 0.60. It is charged on every trade, and the result is expressed in R after costs. **Stress test at 2× cost.**
- **Market and close entries** fill at the bar's close price. **Stop entries** (E4) fill at the stop price plus 0.10 slippage.
- **Same-bar ambiguity:** if the stop and the target (or the trail) are both inside one 15m bar, resolve it with 1m bars where available. Where 1m bars aren't available, count it as a **loss**.
- **R** = the distance from entry to the initial stop, plus costs.

## 5. Benchmarks
1. **Control bands (BM-a).** For each G1 zone, 3 bands of the same height, placed 0.10–0.20 × ADR away on the same side of price, not overlapping any real zone (seeded random placement). Same S0 rules and baseline E/S/X.
2. **Random-time trend entry (BM-b).** Inside the same live windows, at random 15m closes (10 per real signal), enter in the 4H trend direction, using the stop distance from a real signal (resampled) and baseline X1.
3. **Negative controls.** G2 (counter-trend primary) and G3 (secondary), with the baseline rule.

**The method only "works" if G1 beats BM-a and BM-b after costs.** The variants are then compared within G1.

## 6. Data and splits
**Precondition step 0** (before any statistic is computed):
- Confirm that TradingView Bar Replay windows load 15m and 1m OANDA:XAUUSD bars, and that they are readable by the same JavaScript bar API.
- Record the actual bar coverage per window.
- If 1m can't be loaded for a window, E1, E3 and S2 are *not computed* for it. **No 5m substitute** is used in validation or holdout.

| Split | Period | Timeframes | Use |
|---|---|---|---|
| **Discovery** | 15m: 3 Feb – 16 Dec 2026 (live chart). 1m: the available live weeks; earlier weeks may use 1m replay windows if step 0 works | 4H, 1H, 15m, 1m | Build the code; fix the Z5 tercile cut points; check the logic. **Already-seen data**: no conclusion rests on it alone |
| **Validation** | 6 Bar Replay windows starting on Mondays **3 Apr 2023, 3 Jul 2023, 30 Oct 2023, 11 Dec 2023, 12 Feb 2024, 5 Aug 2024** (seed 20261217), each the 1m replay length (about 3.5 weeks), with 15m/1H/4H for the same period | same | First real test |
| **Holdout** | 6 windows starting **1 Apr 2019, 10 Jun 2019, 20 Apr 2020, 29 Jun 2020, 10 Aug 2020, 9 Aug 2021** (seed 17122026) | same | Opened **once**, after the validation verdicts are written and committed |

- Window dates were drawn by the seeded script (Mondays, ≥ 35 days apart) and are fixed here.
- Raw bars are **not** committed (OANDA/TradingView terms). Only the code, the per-trade logs (times, prices rounded to 0.1, R) and the summaries are committed.

## 7. Statistics and decision rules
- **Report, per variant and group:**
  - n, win rate, average win and loss in R, expectancy (R/trade after costs), profit factor, total R, max drawdown in R, longest losing run;
  - the split by session (Asia / London / NY), by side, and by window or month.
- **Uncertainty:** a bootstrap 90% CI (10,000 resamples, trades resampled within day-blocks) for the expectancy and for **paired differences** vs the baseline, on the same signals where the variant is defined on them.
- **Primary comparisons** (fixed list, Holm-corrected at family α = 0.10):
  1. G1 baseline vs BM-a;
  2. G1 baseline vs BM-b;
  3. E2 vs E1 (Z3);
  4. E3 vs E1;
  5. E4 vs E1 (Z1);
  6. S3 vs S1;
  7. S4 vs S1;
  8. S2 vs S1 (with E1) (Z2);
  9. X2 vs X1;
  10. X3 vs X1;
  11. X4 vs X1 (Z9);
  12. second vs first sweep (Z4a);
  13. top vs bottom A1 tercile, reaction rate (Z5).
- **A difference is "supported" only if all of these hold:**
  - (a) same sign in discovery and validation;
  - (b) the validation CI excludes 0 after the Holm adjustment;
  - (c) the variant's own validation expectancy after costs is > 0;
  - (d) validation n ≥ 30 per arm;
  - (e) the holdout shows the same sign (the holdout is a confirmation, not a search).
- Partial passes are reported as **"suggestive"**. Failures as **"not supported"**, with the numbers.
- **The full grid** (4 entries × 4 stops × 4 exits) is computed and reported as **exploratory only**. No variant is chosen from the grid.
- **Live-rule change policy:** a rule in `ZONE_METHOD.md` changes only on a "supported" verdict, and the change is written as an amendment there with a link to the report.

## 8. Known risks and limits (stated in advance)
- **Sample size.** The earlier test found about 73 signals in 46 days, using only 1H-base zones across all sessions. G1 is narrower, so expect roughly 0.5–1 signal per day. Six 3.5-week windows give about 50–100 G1 signals in validation, which is marginal for paired differences. If validation n < 30 per arm, the verdict is "insufficient data", not a pass or fail.
- **Regimes.** The 2019–2021 holdout has lower prices and a different ADR. ADR scaling is meant to handle that; we'll report ADR per window.
- **Spreads.** Historical spreads were wider in 2020 (COVID). We use fixed costs plus the 2× stress test rather than real historical spreads.
- **Replay data.** Bar Replay loading behaviour must be verified (step 0). If it fails, validation moves to a **forward window**, 4 Jan – 26 Mar 2027 (fixed now), and the holdout to Dukascopy files the user attaches. Both of those are amendments.
- **Look-ahead.** Zones use only bars closed at or before the cut. Pivots count only once confirmed. 15m swings for the X2 trail count only once confirmed. The 4H trend is taken at the cut and not updated during the window.

## 9. Outputs
- `tests/batch1_zone_entry_code.js`: the generator and evaluator (browser JavaScript, works on bar arrays).
- `tests/batch1_trades_<split>.csv`: per-trade log (no raw bars).
- `tests/batch1_zone_entry_report.md`: the results, verdict per question, and the proposed rule changes (if any).

## Amendments
- **A1 (17 Dec 2026, 22:45 UK, before any results).** Step 0 passed (`batch1_step0_data_check.md`).
  - Window definition made exact: each validation or holdout window's replay point is **the Friday 20:50 UTC that falls 18 days after the listed start Monday**.
  - The test period is the 1m coverage that replay returns (about 3–3.7 weeks).
  - 15m, 1H, 4H and 1D bars loaded at the same replay point provide context only.
  - Signals are evaluated only inside the 1m coverage, so that E1, E3 and S2 are always defined.
  - Trades still open at the replay point are closed at the last available price and flagged.
- **A2 (17 Dec 2026, 22:55 UK, before any results).** Implementation details fixed while writing the code (`batch1_zone_entry_code.js`). None of these were chosen by looking at results.
  - **(a) The zone used for signals is the drawn core** (4% ADR), as in live use. "Far edge" and "near edge" mean the core's edges.
  - **(b) Session extremes** use the user's sessions (Asia 00–07, London 08–12, NY 13–17 UK), with the current trading day plus the 2 previous ones.
  - **(c) Base band** = the far wick to the body edge nearest the later price: demand bases [lowest low, highest body top]; supply bases [lowest body bottom, highest high]. Touches count only before the base is broken by a close beyond its far edge. Broken bases are kept (flip).
  - **(d) The E3 stop** is the extreme reached on 1m since the sweep started, + 0.5% ADR.
  - **(e) BM-b stop distances** are resampled from the pool of all G1 signals' S1 risks (in ADR units) found in the same split, which needs two passes.
  - **(f) Trade simulation** runs on 1m bars where 1m covers the trade's 8 hours, and on 15m otherwise (same-bar stop and target counted as a loss). In discovery, the 1m-only variants (E1, E3, S2) exist only in the live 1m weeks.
  - **(g) A stop entry (E4)** is counted as a loss if its fill bar also reaches the stop, and the simulation starts at the next bar.

