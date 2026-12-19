# Catalogue of tested hypotheses (OANDA:XAUUSD), as of 19 Dec 2026

Every entry was pre-registered, tested on discovery and validation data with fixed rules, and compared with a random-walk or shuffle/sign-flip null (or with benchmarks and costs). Full numbers are in `tests/*_report.md`.

| ID | Hypothesis | Source | Result | Report |
|---|---|---|---|---|
| Base | Zone method v2: primary trend-aligned zone + sweep + 15m reclaim is profitable | our method | **Rejected.** +0.03R (2026), −0.29R (2023–24), −0.25R (2019–21) after costs; no better than arbitrary bands | batch1 |
| Z1 | Stop-entry beyond the reclaim bar / early 1m entry beats the 15m-close entry | ch 8 | Rejected (stop entry worse in all three splits) | batch1 |
| Z2 | 1m-swing stop beats the sweep-extreme stop | ch 8, 16 | **Rejected: worse in all three splits** | batch1 |
| Z3 | The 1m confirmation step adds value | our method | Not supported: the 15m-close entry was better in all three splits | batch1 |
| Z4 | Second sweep beats first sweep | ch 10, 17 | **Rejected: worse in all three splits** | batch1 |
| Z5 | A fast approach into a zone reverses more often | ch 15 | Not supported (inconsistent) | batch1 |
| Z9 | Partial at 1R + breakeven, trailing or no-target exits beat 2R | ch 18 | Not supported | batch1 |
| M09a–c | A failed break of the previous day / Asia / last week's range goes to the midpoint or the other side | ch 15, 22 | Rejected (matches a random walk; the earlier "61% to mid" is geometry) | batch2 |
| Z6 | Equal highs/lows break more often than single levels | ch 13, 21 | Not supported | batch2 |
| Z8 | The first retest after a 4H BOS bounces; it beats later retests | Part III, ch 23 | Rejected | batch2 |
| M21 | A move of about 1 ADR from the open is exhausted | ch 13 | Rejected | batch2 |
| M01a | About 80% of reversal attempts in strong trends fail | Part III | Rejected (30–41%, the chance rate) | batch3 |
| M01b | About 80% of tight-range breakouts fail | ch 15 | Rejected | batch3 |
| M02 | Spikes give about 60% follow-through | Part III, ch 21 | Rejected (48–52%) | batch3 |
| M03 | Corrections have two legs | ch 20 | Rejected | batch3 |
| M05 | Second counter-trend entries beat first entries | ch 10 | Not supported (reversed in the holdout) | batch3 |
| M15 | Session extremes form in the first hour | ch 12, 23 | **True as a description for London (72–84%) and the opposite for Asia, but explained by volatility timing** (sign-flip null) | batch4, batch4c |
| M14 | Opening-range size predicts session type | Part IV | Rejected (the apparent effect is mechanical) | batch4 |
| M16 | London trend → lull → NY resumption | ch 25 | Untestable as defined (rare); London direction doesn't predict NY's first break | batch4 |
| 4b P1–P3 | At 09:00, the first-hour direction / Asia sweep / close position predicts which London extreme holds | user request | Rejected (geometry only; trades lose) | batch4b |
| M19 | Follow-through after strong trend days | Part III, ch 24 | Rejected (no stable effect; reversal-prone in some periods) | batch5 |
| M11 | The 20-gap-bar EMA test leads to a retest of the extreme | ch 6–23 | Rejected | batch5 |
| M18 | Strong first-bar breakouts of London/NY follow through | ch 23 | Rejected | batch5 |
| B1 | Two-bar reversal at a 10-bar extreme, entry beyond both bars | ch 6 | Not supported | batch6 |
| B2 | Outside-bar breakout entries are poor | ch 7 | Not supported (no effect) | batch6 |
| B3 | Inside-bar colour after a breakout bar predicts continuation | ch 6 | Not supported (the sign flips) | batch6 |
| B4 | ii counter-trend breakouts beat with-trend ones | ch 6 | Not supported | batch6 |
| B6 | A shaved-close trend bar in a strong trend → continuation | ch 6 | **Passed the protocol, but the effect is tiny** (+0.003 / +0.058 / +0.011); not tradeable after costs | batch6 |
| B7 | A strong reversal bar beats a weak one at a 20-bar extreme | ch 5 | Not supported | batch6 |
| M08a | A spike is followed by a measured move (spike height projected) more often than chance | ch 6, 15, 21 | Not supported (−0.043 / −0.018 / +0.006) | batch7 |
| M08b | The measured-move target is a turning point (vs placebo 0.75× / 1.25× levels) | ch 6, 21–22 | Not supported (sign flips) | batch7 |
| B8a | A third push (three pushes / wedge) is followed by a counter-trend break | ch 15, 21, 24, 26 | Not supported; the opposite is about −0.01, read as no effect | batch7 |
| B8b | Channels end on the third push more than the second | ch 15 | Not supported | batch7 |
| B8c | Shrinking stairs (smaller last push) make the reversal more likely | ch 14, 15 | Not supported | batch7 |
| M12a | The ch 19 strength checklist at 2 hours into NY predicts the rest of the day | ch 19 | Not supported: unstable by year (+0.18 to −0.12), about 0 pooled | batch7 |
| M12b | The checklist predicts better than plain momentum | ch 19 | Not supported | batch7 |
| M04a | A 3rd consecutive climax brings a bigger correction than the 1st | ch 6, 21 | Not supported (−0.013 / +0.055 / +0.012) | batch8 |
| M04b | Exhaustion after a 30+-bar leg | ch 18 | Not supported | batch8 |
| M07 | A broken channel returns to its start | ch 1, 15, 21 | Not supported (+0.025 / +0.024 / −0.013) | batch8 |
| M10a–b | Final-flag breakouts after a 10+-bar trend fail | ch 5–7, 15 | Not supported (depends on the year) | batch8 |
| M17 | Small-pullback trend resumes after a 1.5× pullback | ch 18, 23 | Not supported (wrong sign in all splits; few events) | batch8 |
| M20 | Last-hour drift with the daily trend | ch 18 | Not supported; below costs either way | batch8 |
| Z7 | Breakout pullback to a broken 1H level resumes | ch 17, 18 | Not supported (slightly negative in all splits) | batch8 |
| P8 | Combined rule (zone signal + 0.15-ADR stop + NY + weekly prior) is profitable | Phase 8 | **Not supported** (+0.04 / +0.06 / −0.17 R). The improvement over the base is supported (+0.01 / +0.26 / +0.19 R) | phase8 |
| P9 | A morning-information forecast ranks/sizes the NY session better than the recent average | Phase 9 | **Not supported** (ranking +0.17 in-sample / +0.08 / −0.00; level accuracy fails) | phase9 |
| M06a | Join strong momentum after 3 non-climactic with-trend bars | ch 6, 11, 16 | Not supported (−0.135 / +0.083 / −0.072) | batch9 |
| M06c | Enter at the close of a big spike bar | ch 6, 18 | Not supported (+0.079 / +0.021 / −0.033) | batch9 |
| M13a | Strong signal bars do worse than weak ones in strong trends | BB+, T109 | Not supported (sign depends on the period) | batch9 |
| M13b | The biggest bar of a trend day is counter-trend | T110 | Not supported (+0.085 / +0.049 / −0.026 vs null) | batch9 |
| M13c | Quiet starts lead to big trend sessions | BB | Not supported (wrong sign in every period) | batch9 |
| M22 | A small late range expands before the close | T118 | Not supported: mechanical, random paths do the same | batch9 |
| LC | Late-session counter-move (11–12 Pacific) | R, T116 | Not supported | batch9 |
| B5 | Micro equal highs/lows inside a spike → continuation | KK | Not supported (reversed in the holdout) | batch9 |
| Z10 | Fade a strong trend only after a trend-line break and a strong reversal bar | ch 17 | Not supported (−0.063 / +0.004 / −0.063) | batch9 |
| T121 | Wait 1–2 bars after a report instead of entering on the release bar | ch 21, p. 386 | Not supported (no difference) | batch9 |

## Methodological lessons (now standard)
1. **Check every test on synthetic random walks first.** Four of our first designs had built-in biases:
   - the horizon truncation;
   - the bar-touch rule;
   - opening-range mechanics;
   - shuffle nulls confounded by volatility timing.
2. **Use a sign-flip null for timing questions**, so that volatility seasonality isn't mistaken for structure.
3. **Fixed point costs swamp small stops** in low-price years. Use a minimum stop as a share of ADR.
4. **A year that looks strong is not evidence.** M12a was Holm-significant in 2024–25 and reversed in 2026; individual years swung between +0.18 and −0.12. Always require the same sign across splits.
5. **Check session-window code for day-boundary look-ahead.** The gold trading day starts at 23:00 UK, so "later in the same trading day" must be defined by time, not by hour of day (Batch 8 M17, caught on random walks).
6. **Don't divide the target and the predictors by the same noisy quantity.** Phase 9's ratio version "forecast" pure noise through ADR's wobble; the random-walk check caught it.
