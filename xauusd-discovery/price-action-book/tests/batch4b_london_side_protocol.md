# Batch 4b protocol: which side of London's first hour holds?

**Status: pre-registered, 18 Dec 2026 10:00 UK. Frozen on commit.** No results have been computed for these predictors.

**Why:** Batch 4 confirmed that London (08:00–12:00 UK) sets its high or low in the first hour (08:00–09:00) in 72–84% of sessions. That's only usable if the holding side can be predicted at 09:00. **This is the user's request (18 Dec).**

**Instrument:** OANDA:XAUUSD, 15m bars, UK time.

## Definitions
| Term | Definition |
|---|---|
| **FH** | The London first hour: the 4 bars from 08:00 to 09:00. FH high / FH low; c09 = the close at 09:00 |
| **Rest** | The bars from 09:00 to 12:00 |
| **Low holds** | No rest bar trades below the FH low. **High holds** is the mirror |
| **Asia range** | High and low of 00:00–07:00 UK on the same date |
| **sADR** | 14-session average London range (as in Batch 4) |

**Null:** keep the first hour fixed and reshuffle the rest bars' shapes **200 times** from c09. The null probability is the share of shuffles where the side holds. It keeps the rest-of-session volatility and destroys order. **Excess = real − null.**

## Three predictors (each is a rule available at 09:00)
1. **P1, first-hour direction:**
   - If c09 > the 08:00 open, predict that **the FH low holds**. If c09 < the open, predict that the FH high holds.
   - Hit = the predicted side holds.
2. **P2, an Asia sweep in the first hour:**
   - If the FH traded above the Asia high but not below the Asia low, predict that **the FH high holds** (the sweep reverses). Mirror for a sweep of the Asia low.
   - Sessions where the FH swept both sides of Asia, or neither, are not events.
3. **P3, the close position at 09:00:**
   - If c09 is in the top 25% of the FH range, predict that **the FH low holds**. If it's in the bottom 25%, predict that the FH high holds.
   - Otherwise no event.

**Primary tests** (Holm, α = 0.10, on validation): the excess for P1, P2 and P3 (two-sided).

**Secondary (exploratory):**
- The hit rates themselves.
- The rules split by year.
- **A trade version of each rule:**
  - entry at c09 in the predicted direction;
  - stop beyond the predicted-holding extreme + 0.05 × sADR (at least 0.15 × sADR from the entry);
  - exit at the 12:00 close, or at the stop;
  - cost 0.6 points; R after costs.

## Data and splits
| Split | Data | Note |
|---|---|---|
| **Discovery** | Live 15m, 3 Feb – 16 Dec 2026 | |
| **Validation** | Replay loads already in memory: 2024 and 2025 | These loads were used for Batch 4 (M15) and for one descriptive count ("the first-hour extreme is opposite the *session's* move"). That count used the session's own outcome, not any 09:00 predictor. **P1–P3 have not been computed on any data.** |
| **Holdout** | **New, untouched loads: 15m with the replay point at the last trading Friday of 2022 (30 Dec 2022) and 2023 (29 Dec 2023), 20:50 UTC** | Opened only after the validation verdicts are committed. **2019 and 2021 are not used**, because they were looked at in Batch 4 |

- The first 30 days of each load are skipped (to complete sADR).
- **Day-block bootstrap**, 10,000 resamples.
- **"Supported"** = same sign in discovery and validation, Holm-significant in validation, and same sign in the holdout.
- **"Tradeable"** additionally requires the trade version's expectancy after costs to be > 0 in both validation and holdout.

## Amendments
(none)

**Random-walk check (before real data, 18 Dec 10:05):** four synthetic seeds. Excesses were all within ±0.04 and no p was below 0.07, so the method is clean.
