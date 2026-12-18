# Batch 5 protocol: follow-through, the 20-gap-bar setup, and first-bar breakouts (M19, M11, M18)

**Status: pre-registered, 18 Dec 2026 10:35 UK. Frozen on commit.** No results have been computed.

**Source:** `SYNTHESIS.md` Tier B, chosen because they are mechanical and fit the data we have. Items already covered by earlier batches are not repeated:
- M06 "join momentum" is answered by the M02 spike test (Batch 3: 48–52%, no edge);
- M10 tight-range breakouts by M01b;
- M14/M13 "quiet start → big trend" by Batch 4.

**Instrument:** OANDA:XAUUSD.
**Method:** martingale p0 or a base-rate comparison; no time horizon; a same-bar tie counts as 0.5; day-block bootstrap with 10,000 resamples; Holm across the 3 primary tests (α = 0.10); random-walk check before real data.

## M19: follow-through days (book: Part III intro, ch 24)
- **Daily bars from 2005.** ADR = the mean range of the previous 14 days.
- **Strong trend day:** range ≥ 1.0 × ADR **and** |close − open| ≥ 0.7 × range. Its direction is d.
- **Outcome:** the next day closes in direction d (next close vs next open).
- **Primary:** P(the next day goes with d | strong day) − P(the next day goes with d | any day), with d matched (up and down events pooled; each event's base rate is that split's unconditional rate for its direction).
- **Book prediction:** > 0.
- **Splits:** discovery 2005–2012; validation 2013–2019; holdout 2020 – Dec 2026.

## M11: the 20-gap-bar setup (book: ch 6, 7, 11, 18, 19, 23)
- **4H bars.** EMA20 and ATR14.
- **Bull gap run:** ≥ 20 consecutive bars whose **low** is above the EMA.
- **Event:** the first later bar whose low ≤ the EMA. Mirror for bears.
- **From** P = that bar's close:
  - T = the extreme of the gap run (a retest of the trend high);
  - S = EMA − 1 × ATR.
- **Primary:** excess vs p0. **Book prediction:** > 0.
- **Splits:** discovery 2014–2018; validation 2019–2022; holdout 2023 – Dec 2026.
- **Secondary:** the same on 1H (2023–2026, exploratory).

## M18: breakout of a strong first 15m bar (book: ch 23)
- **Bars:** the first 15m bar of London (08:00) and of NY (13:00 UK).
- **Strong:** body ≥ 0.6 × range **and** range ≥ 1.0 × ATR15 (14 bars).
- **Event:** in the same session, price trades beyond the bar's extreme in the bar's direction.
- **From** P = that extreme:
  - T = P + d × the bar's range;
  - S = the bar's opposite extreme.
  - p0 = 0.5 by construction (equal distances).
- **Primary:** excess, London and NY pooled. **Book prediction:** > 0.
- **Splits:** discovery 2026 live 15m; validation the 2024 and 2025 replay loads; **holdout new 2022 and 2023 loads, only if validation passes.**
- **Secondary:** London and NY separately; the 14:30 UK bar (US cash open) as an alternative NY "first bar".

## Decision
**"Supported"** = same sign in discovery and validation, Holm-significant in validation, and same sign in the holdout.

## Amendments
(none)

**Random-walk check (before real data, 18 Dec 10:45):** three seeds. M19 excess −0.008 to +0.041; M11 −0.032 to +0.012 (p > 0.35); M18 +0.003 to +0.054 (p > 0.11). Clean.
