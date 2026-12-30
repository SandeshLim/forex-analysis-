# Polaris Atlas — Discovery part 3: structure confirmation, confluence and context (2022–2023)

**Status:** discovery only. Same 1m OANDA:XAUUSD data (494 complete days). The outcome is the same as in part 2: which comes first within 60 minutes, 0.1 ADR back toward the reversal side or 0.1 ADR onward (about 2.5 points). Chance is 50%.

## 1. Does structure confirmation after a sweep help? (section 9 of the brief)
**Rule (1m, swing pivots with 3 candles each side):**
1. **Sweep:** the first 1m candle through the level closes back inside.
2. **CHoCH:** within 30 minutes, a 1m close beyond the last confirmed swing on the other side, made before the sweep.
3. **Lower high (or higher low):** a confirmed pivot that stays below the sweep extreme.
4. **BOS:** a 1m close beyond the low made between the CHoCH and that pivot, within 90 minutes of the sweep, without the sweep extreme being taken.

**Trade version:**
- Entry at the close of the confirming candle.
- Stop 0.5% ADR beyond the sweep extreme; target 2R.
- Up to 4 hours; costs 0.8 points per trade (0.6 spread + 0.2 slippage).

All four level families are pooled (Asia, London, previous day, previous week).

| Stage | Events | Reversal first | Dummy levels | Trades | Average R after costs | Dummy levels |
|---|---|---|---|---|---|---|
| Sweep only | 628 | 49% | 50% | — | — | — |
| Sweep + CHoCH | 178 | 46% | 44% | 221 | **−0.32R** | −0.34R |
| Sweep + CHoCH + lower high + BOS | 97 | 55% | 48% | 123 | **−0.06R** | −0.20R (beat in 17% of dummy draws) |

**Reading:**
- **CHoCH alone was a losing entry** (−0.32R per trade), no better than at made-up levels.
- **The full CHoCH → LH → BOS sequence did better** (55%, −0.06R), and only 17% of the 200 dummy draws did as well. So far the sequence is the most promising rule in the Atlas.
- **It still lost money, and the edge is not statistically reliable.** With 97 events the uncertainty is about ±8 points either way. It's carried forward to validation as a hypothesis, not a finding.
- "Sweep without a CHoCH" shows only about 30–36% reversals. That's look-ahead (a CHoCH that never appears means price didn't come back), so it isn't usable.

## 2. Confluence (section 11)
**Levels counted at the time of the touch:**
- ASH, ASL and ASM;
- LDH, LDL and LDM (once London is finished);
- PDH, PDL and PDM;
- PWH, PWL and PWM.

| Other levels within… | 0 | 1 | 2+ |
|---|---|---|---|
| $0.15 (your Polaris max group width) | 51% (1,251) | 47% (88) | 67% (3) |
| 0.05 ADR (about $1.2) | 50% (800) | 52% (433) | 51% (109) |

**Overlapping levels did not react more than single levels.** At your $0.15 tolerance real confluence is rare: 91 touches in two years, and only 3 with two or more extra levels.

*Limitation:* I can't reproduce the indicator's own 15-day historical-level memory exactly, so "historical Polaris levels" here means the sessions, days and weeks above.

## 3. Context splits (section 12): first touch of any level, 1,342 resolved events
| Split | Reversal first |
|---|---|
| Reversal would be **with** the 4H trend / **against** it | 49% (635) / 52% (707) |
| … sweeps only: with trend / against | 45% (312) / 53% (316) |
| Day's range so far < 0.5 ADR / 0.5–0.8 / 0.8–1.0 / > 1.0 | 49% / 54% / 50% / 49% |
| Mon / Tue / Wed / Thu / Fri | 53% / 46% / 49% / 50% / 55% |
| 2022 / 2023 | 51% / 50% |

- **The trend doesn't rescue the levels.** If anything, sweeps where the reversal would *follow* the 4H trend reversed less often (45%), the opposite of the usual advice. It's within noise for this many splits.
- **Friday's 55% doesn't repeat:** 63% in 2022, 48% in 2023. Tuesday's 46% is similar in both years (45% and 48%), but small and uncorrected.
- **2022 and 2023 match** (51% against 50%). The "no edge" result is stable across years, not an average of opposite years.

## Discovery summary (parts 1–3)
1. **Session relationships** (64 measures): all matched random-direction paths.
2. **Level events** (40 measures): all matched chance and dummy levels.
3. **Structure, confluence and context:** one weak lead, sweep → CHoCH → LH → BOS, still negative after costs.

**What goes forward to pre-registration** (tested once on 2024–25, then the untouched 2026 holdout):
- **H1:** sweep → CHoCH → LH → BOS at Polaris levels beats dummy levels on the reversal-first rate.
- **H2:** the same trade earns more than 0R after 0.8-point costs.
- **H3:** NY accepting beyond a London extreme for 15 minutes reverses more than dummy levels (the q 0.86 lead from part 2). This is expected to fail; it's a control.
- **Expectation test, not edge:** the descriptive geometry from part 1 (London takes the nearer Asian extreme, NY out-ranges London) should repeat at about the same rates.
