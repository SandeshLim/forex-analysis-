# Polaris Atlas — Discovery part 1: the session probability matrix (2022–2023)

**Status:** discovery (exploration) only. Nothing here is validated. Method: `METHODOLOGY.md`. Code: `atlas_code.js` (passed the random-data check).

**Data:**
- OANDA:XAUUSD **1-minute** bars from TradingView Bar Replay: **705,146 bars**, 2 Jan 2022 – 1 Jan 2024.
- 38 replay loads. Two blocks (1–21 Jul and 1–19 Sep 2022) had to be reloaded after the gap check.
- The only remaining gaps are market closures (Good Friday, Christmas, New Year).

**Sessions:** exactly as FE9 Polaris Christmas Edition v2.1, in New York time:
- Asia 20:00–02:00;
- London 03:00–07:00;
- NY 08:00–12:00;
- the between-session periods are measured separately.

A day counts only if every session has at least 90% of its minutes. ADR21 uses the previous 21 complete days only.

**Sample:** 494 complete trading days (Feb 2022 – Dec 2023; January is used to warm up the ADR).

**How to read the table:**
- **Real** = the share of eligible days in 2022–23 (90% Wilson interval).
- **Random** = the average over 200 copies of the same 705,146 minutes, where each candle keeps its time and size but gets a random direction. That shows what gold's volatility timing alone produces.
- **q** = the p-value after correcting for all 64 comparisons (Benjamini–Hochberg). **q < 0.10 would count as a discovery. None reached it.**

## Headline
> **In 2022–23, nothing that Asia or London did gave information about what came next beyond what random paths with gold's candle sizes produce.** All 64 measurements were inside the random range. Many of them still *look* convincing, for example "Asia closes in its top quarter → London takes the Asian high 65% of the time". That is geometry, not prediction: the random copies give 67%.

## 1. Sizes (section 7 of the brief)
| Median ratio | 2022–23 |
|---|---|
| London range ÷ Asia range | **1.04** |
| NY range ÷ London range | **1.80** |
| NY range ÷ Asia range | 1.95 |
| Asia as % of ADR21 | 30% |
| London as % of ADR21 | 33% |
| NY as % of ADR21 | 61% |

| London ÷ Asia | Share of days | NY range > London range | NY takes both London extremes | NY reverses London's direction |
|---|---|---|---|---|
| < 25% | 0% (no days) | — | — | — |
| 25–50% | 5% (27 days) | 96% (random 98%) | 56% (50%) | 67% (49%), too few days |
| 50–75% | 21% (102) | 96% (96%) | 44% (44%) | 48% (50%) |
| 75–100% | 21% (104) | 93% (93%) | 35% (38%) | 50% (50%) |
| > 100% | 53% (261) | 79% (81%) | 28% (27%) | 48% (50%) |

**Answer to your compression question:**
- **It's real, but it's mechanics.** London was smaller than Asia on 47% of days, and NY was bigger than London on about 85% of days.
- **Random paths do the same.** NY covers the hours when gold's candles are biggest, so it almost always out-ranges a small London. Compression doesn't tell you *which way* NY will expand: the reversal rates sit at about 50% in every band.

## 2. Asia's structure (section 4)
| | Real | Random |
|---|---|---|
| Asia bullish (close > open) | 48% | 50% |
| Asia high formed before Asia low | 52% | 50% |

| Asia closes in… | Share of days | → London takes ASH only | → London takes ASL only |
|---|---|---|---|
| Q1 (bottom quarter) | 28% | 15% (random 14%) | **64%** (67%) |
| Q2 | 25% | 35% (30%) | 45% (47%) |
| Q3 | 21% | 46% (47%) | 25% (30%) |
| Q4 (top quarter) | 26% | **65%** (67%) | 13% (14%) |

**The closing quarter "predicts" the side London takes only because that side is closer.** Random paths match it point for point.

## 3. London against the Asian range (section 5)
| London… | Real | Random |
|---|---|---|
| Takes ASH only | 40% | 40% |
| Takes ASL only | 38% | 40% |
| Takes both | 12% | 12% |
| Stays inside Asia | 11% | 9% |
| Whole range above ASM / below ASM | 21% / 18% | 20% / 20% |
| Whole range above ASH / below ASL | 4% / 3% | 4% / 4% |
| Takes ASH → closes above ASH ("continues") | 62% of 196 | 62% |
| Takes ASH → closes below ASM ("reverses") | 7% | 9% |
| Takes ASL → closes below ASL | 63% of 186 | 61% |
| Takes ASL → closes above ASM | 7% | 9% |
| Breaks ASM → later reaches the far Asian extreme | 44% of 298 | 41% |

## 4. New York against London and Asia (section 6)
| | Real | Random |
|---|---|---|
| NY takes LDH only / LDL only / both / stays inside | 29% / 33% / 34% / 4% | 32% / 32% / 33% / 2% |
| NY reverses London's direction | 49% | 50% |
| NY continues when Asia and London agree (238 days) | 52% | 50% |
| After London **closes beyond** an Asian extreme: the rest of the day reaches the opposite Asian extreme | 29% of 238 | 32% |
| … returns to the broken Asian level | 76% | 70% (q 0.25) |
| After London **sweeps and closes back inside**: the rest of the day reaches the opposite Asian extreme | 61% of 144 | 61% |
| London range below ASM → NY closes up | 55% of 91 | 49% |
| London range above ASM → NY closes up | 44% of 105 | 50% |
| London closes below ASL → NY up | 46% | 50% |
| London closes above ASH → NY up | 44% | 49% |

## 5. Between sessions (section 10)
| | Real | Random |
|---|---|---|
| Pre-London (02:00–03:00 NY) sweeps ASH / ASL | 29% / 29% | 31% / 31% |
| Pre-NY (07:00–08:00 NY) sweeps LDH / LDL | 26% / 24% | 29% / 29% (q 0.27) |

## 6. What this means (interpretation)
1. **Most session "patterns" are geometry and volatility timing.** London takes one Asian side on about 4 days in 5, the side nearer the Asian close; NY out-ranges London; London rarely closes back through ASM. All of these are what random paths with gold's candle sizes produce. They're useful for setting *expectations* (how far price usually travels, which level is likely to be tested), but they carry no directional edge.
2. **The 2026 "acceptance" result is not confirmed here.** This morning's 2026 study found that, after London closed beyond an Asian extreme, the other side was reached only 9% of the time against 18% for random paths. In 2022–23, with the exact Polaris sessions and 1m data, it was 29% against 32%, which is no real effect. The definitions differ slightly (Polaris Asia starts an hour later, and this uses 1m bars), so the scheduled 2024–25 check tonight still runs, but this is a strong warning that the 2026 result may have been specific to that year.
3. **Nothing from this matrix will be pre-registered as a confirmatory claim.** Writing up hypotheses from results that look like random noise would only test noise.

## 7. Still to do in discovery (on the same 2022–23 data, already loaded)
- **Fine-grained level behaviour:** wick sweeps, 1m/5m/15m close-breaks, acceptance over 15/30/60 minutes, retests, and moves after 5/15/30/60 minutes, with distance-matched dummy levels as controls.
- **Structure confirmation:** CHoCH → LH → BOS against CHoCH alone; displacement and tick-volume confirmations.
- **Polaris confluence:** reactions by the number of overlapping levels, using your $0.05 / $0.15 tolerance and alternatives.
- **Context splits:** the 4H trend, the regime, day of week, and ADR used so far. Results by year (2022 against 2023).
- **Screenshots and the visual atlas:** for anything that survives.
