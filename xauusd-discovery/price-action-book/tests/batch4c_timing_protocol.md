# Batch 4c protocol: is the session-timing effect just volatility? And an hour-by-hour map of daily extremes

**Status: pre-registered, 18 Dec 2026 10:15 UK. Frozen on commit.** No results have been computed for this protocol.

## Why
- Batch 4 confirmed that London sets its high or low in the first hour more often than shuffled bars do, and that Asia does so less often.
- **The shuffle null moves big bars to random times**, while in reality the big bars sit at the London open (and at the end of Asia). Big bars are more likely to contain an extreme, so **part or all of the effect could be volatility timing rather than directional structure.**
- This batch separates the two. It also produces a practical map of **which UK hours gold's daily high and low are set in**, which the user asked for in spirit ("whichever is worth digging", 18 Dec).

## Sign-flip null (the new null model)
- Each 15m bar keeps **its time slot and its size**, but its direction is flipped at random with probability 0.5. A flipped bar has high' = −low, low' = −high and close' = −close, all relative to its open. The path is then rebuilt from the start of the window. **200 repetitions.**
- This keeps volatility seasonality (when the big bars happen) and destroys only directional structure.
- **The excess vs this null measures timing effects *beyond* volatility.**

## Tests
### Q1: M15 again, with the sign-flip null
- Same indicator as Batch 4: the session's high or low within its first 4 bars of 15m.
- Run for **Asia, London and NY** (3 tests).
- The shuffle-null result from Batch 4 is reported alongside, for comparison.

### Q2: hour map of daily extremes
- **Trading day** = 17:00 New York to 17:00 New York, with at least 85 bars of 15m.
- For each UK clock hour h = 0…23: indicator I_h = 1 if the day's high **or** low bar falls in hour h.
- **Reported per hour:**
  - **(a)** the raw rate (descriptive, the practical map);
  - **(b)** the excess vs the sign-flip null (structure beyond volatility).
- **Primary tests:** the 24 hourly excesses, Holm-corrected as one family together with Q1 (27 tests, family α = 0.10).
- **Secondary:** the same map for the high and the low separately, and the shuffle-null rate for comparison.

## Data and splits (same as Batch 4b)
| Split | Data |
|---|---|
| **Discovery** | Live 15m, 3 Feb – 16 Dec 2026 |
| **Validation** | Replay loads 2024 and 2025 (already in memory) |
| **Holdout** | **New replay loads, 2022 and 2023** (still untouched), opened only after the validation verdicts are committed |

- **Bootstrap:** by day, 10,000 resamples.
- **"Supported"** = same sign in discovery and validation, Holm-significant in validation, and same sign in the holdout.

## Amendments
(none)

**Synthetic check (before real data, 18 Dec 10:20):** a random walk was given **volatility seasonality only** (3× volatility at 08:00, 13:00 and 14:00 UK, 0.6× from 01:00 to 06:00), with no directional structure.
- **The Batch 4 shuffle null produced large fake effects:** London +0.34 to +0.37, NY +0.15 to +0.22, Asia +0.20 to +0.22, all p ≈ 0.
- **The sign-flip null removed them:** London −0.01 to +0.01, NY −0.03 to 0.00, Asia +0.05 to +0.06 (p 0.07–0.17). The hour-map excesses were within ±0.02.
- So the shuffle null **can't** tell volatility timing apart from directional structure, and the sign-flip null can. This is why Batch 4c exists.
