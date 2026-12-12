# PWH/PWL phase 2: pre-registered protocol (written 12 Dec 2026, before the strategy tests)

- **Data:** OANDA:XAUUSD 1H, 2 Jan 2023 – 11 Dec 2026. 23,362 bars, 1,019 trading days, 206 weeks, 205 week pairs.
- **Location:** the data stays in the browser and is not exported or committed.

## Definitions
- **Trading day:** New York time + 7 h, so the day rolls at 17:00 New York (handles DST automatically). Trading-day weekdays are Mon–Fri only; Sunday-evening bars belong to Monday.
- **Week:** the Monday of the trading day. 195 weeks have 5 days; 11 holiday weeks have 4.
- **Sessions:** UK local time from `Intl` (Europe/London, so DST is handled automatically).
  - Asia 01–07, London 08–12, gap 12–13, New York 13–17, other 17–01.
- **ADR:** mean high-low range of the previous 20 trading days, known at the week open.
- **Signal:** `pc` = (previous week close − previous week low) / previous week range.
  - **Long signal:** `pc` ≥ 0.75; target PWH.
  - **Short signal:** `pc` ≤ 0.25; target PWL.
- **Regime:** the previous week's close vs the 20-week simple moving average of weekly closes (bull or bear).
- **Volatility tercile:** ADR / price.
- **Intrabar ambiguity:** if a stop and a target both fall inside one 1H bar, it counts as a **loss** (conservative). An optimistic variant is reported separately.

## Pre-specified strategies (no parameter search)
- **S0 (proximity baseline):** at the week open, trade toward whichever of PWH/PWL is nearer.
- **S1:** on signal weeks, enter at the week open toward the target.
  - Stop: 1.0 ADR.
  - Exits: take profit at 2R, 3R or 5R; **or** take profit at the PWH/PWL level itself (only if that is at least 1R away).
  - Time exit at the last bar of the week.
- **S2:** on signal weeks, Monday–Wednesday only, if the target has not yet been hit:
  1. After 07:00 UK, price trades below that day's Asia (01–07) low (above the Asia high, for shorts).
  2. Enter at the first 1H close back inside.
  3. Stop: sweep extreme ∓ 0.1 ADR. Take profit at 2R, 3R or 5R; time exit at week end. One trade per week.
- **S3 (phase-1 daily-close failure):** after a PWL break, if the trading day closes back above PWL → long at that close. Stop: week low − 0.1 ADR. Take profit at 2R, 3R or 5R, or the previous week's mid. Time exit at week end. Mirror for PWH.
- **Costs:**
  - Round trip: $0.50 (spread 0.35 + commission/slippage 0.15).
  - Stress case: $1.00.
  - An extra $0.20 slippage on stop exits.
- **Out-of-sample:** in-sample 2023–2024, out-of-sample 2025–2026. There is no fitting, so the split checks stability. A per-year walk-forward is also reported.
- **Baseline for predictive value:** compare target-hit rates of signal weeks with non-signal weeks in the same distance-to-target bin (in ADR units), plus S0 against S1.
