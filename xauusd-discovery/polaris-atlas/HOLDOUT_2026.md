# Polaris Atlas — 2026 holdout (confirmation only)

**Run on 30 Dec 2026, about 22:00 UK.** Same frozen code as the validation. By the rule fixed in `PREREGISTRATION_2024_25.md`, H1 and H2 had already failed in 2024–25, so this run can only confirm or question "no edge".

**Data:**
- OANDA:XAUUSD 1m from 18 Bar Replay loads (plus Nov–Dec 2025 bars as the ADR warm-up): 390,082 bars.
- Gaps over 55 h: Good Friday and Christmas only.
- **256 complete trading days**, 2 Jan – 29 Dec 2026.
- Chart restored: replay off, 1m, autoscale off.

| | 2022–23 discovery | 2024–25 validation | **2026 holdout** |
|---|---|---|---|
| H1: sweep → CHoCH → LH → BOS, reversal first (real vs dummy levels) | 55% vs 48% (n 97) | 53% vs 48% (n 106) | **41% vs 47%** (n 37), p 0.66 |
| H2: average R after 0.8-point costs | −0.06R (123) | −0.16R (135) | **+0.08R** (48; 90% CI −0.19 to +0.36), p 0.32; dummy levels +0.09R |
| H3: NY accepts beyond a London extreme 15 min, reversal first | 57% vs 49% | 50% vs 50% | 49% vs 47% (n 67) |

## Reading
- **H1 flipped sign in 2026.** The setup reversed *less* than at made-up levels.
- **H2 was slightly positive in 2026, but made-up levels earned the same (+0.09R).** It came from 2026's trending market, not from the Polaris levels. Over all 2022–26 it averages about −0.08R per trade (306 trades).
- **Confirmed: no predictive edge** from FE9 Polaris sessions or levels on OANDA:XAUUSD across 2022–2026.
