# Visual encyclopaedia, version 1 (18 Dec 2026)

Fifteen annotated OANDA:XAUUSD charts. Each one shows **what the pattern looks like, the earliest bar at which it could be recognised without hindsight, and what happened next**. Alongside sits what our tests say about the pattern across all cases.

## How the examples were chosen (read this first)
- **Tested setup (E01–E03):** one success, one failure and one ambiguous case of the playbook rule (Phase 8 version). Each was drawn at random (seed 1812) from the 119 qualifying 2026 NY signals that are *not* used in the practice drills.
- **Book patterns (E06–E15):** for each pattern, one example where the book's prediction came first and one where it didn't. Each was drawn at random (seeds 2026 and 1218) from all 2026 events of the *exact definition we tested*.
  - Showing one of each is deliberate: the pictures show **what the pattern looks like, not how often it works**.
  - For how often, read the "Across all tested cases" box on each image.
- **Context (E04–E05):** a typical example of each regularity. E04's week is not one of the drill weeks.
- **Data:** OANDA:XAUUSD 15m (1H for E04) from the live chart, rendered from the same bars the tests used. Raw bars are not stored in this repo.

## Colour and mark conventions
| Mark | Meaning |
|---|---|
| Green / red box | Primary buy / sell zone core (your colours) |
| Grey band | Sessions: Asia 00–07, London 08–12, NY 13–17 UK |
| Purple dashed vertical line | **Earliest recognisable point**: the close of the bar at which every condition was known |
| Purple circle | What happened first (target, stop, or the opposite level) |
| Solid / dashed / dotted black line | Entry or reference price / stop or opposite level / target |
| Hollow / filled candle | Up / down bar (kept neutral so that green and red mean zones only) |

## Entries
| # | File | Date (UK) | What it shows | Earliest recognisable | What happened | Evidence status |
|---|---|---|---|---|---|---|
| E01 | `img/E01_setup_success.png` | Fri 20 Feb 2026 | Tested setup, buy | 15m close 15:15 | Target, +1.94R | Rule ≈ breakeven 2024–26, −0.17R 2019–23 (`../tests/phase8_combo_report.md`) |
| E02 | `img/E02_setup_failure.png` | Tue 7 Jul 2026 | Tested setup, buy | 15m close 17:00 | Stop, −1R | as above |
| E03 | `img/E03_setup_ambiguous.png` | Fri 26 Jun 2026 | Tested setup, sell | 15m close 17:00 | 8-hour time exit, +0.09R | as above |
| E04 | `img/E04_context_weekly_prior.png` | Week of 30 Nov 2026 | Top-quarter weekly close → PWH | Friday close | PWH broken at the Sunday 23:00 open | Descriptive: ~88% over 26 years; no value as an entry filter |
| E05 | `img/E05_context_volatility_clock.png` | Tue 28 Apr 2026 | Where the day's high and low form | — | High 01:00, low 13:00 | Descriptive hour map (`../tests/batch4c_timing_report.md`) |
| E06 | `img/E06_measured_move_success.png` | Fri 14 Aug 2026 | Measured move from a spike | close 13:15 | Target reached first | **Not supported** (batch 7, M08) |
| E07 | `img/E07_measured_move_failure.png` | Thu 23 Jul 2026 | Measured move from a spike | close 14:30 | Spike start reached first | **Not supported** |
| E08 | `img/E08_three_pushes_success.png` | Mon 24 Aug 2026 | Three pushes up | close 15:15 | Broke back through the last swing | **Not supported** (batch 7, B8) |
| E09 | `img/E09_three_pushes_failure.png` | Fri 20 Mar 2026 | Three pushes down | close 19:30 | The trend carried on | **Not supported** |
| E10 | `img/E10_final_flag_success.png` | Thu 19 Mar 2026 | Final flag after a 10+-bar trend | close 22:15 | Breakout failed through the flag | **Not supported** (batch 8, M10) |
| E11 | `img/E11_final_flag_failure.png` | Tue 2 Jun 2026 | Final flag after a 10+-bar trend | close 17:30 | Breakout carried on | **Not supported** |
| E12 | `img/E12_third_climax_success.png` | Mon 7 Sep 2026 | Third climax bar in a leg | close 02:30 | Corrected to the climax open | **Not supported** (batch 8, M04) |
| E13 | `img/E13_third_climax_failure.png` | Wed 29 Jul 2026 | Third climax bar in a leg | close 19:30 | The trend carried on | **Not supported** |
| E14 | `img/E14_strength_checklist_success.png` | Wed 2 Sep 2026 | Strength checklist 7/9 at 15:00 | 14:45 bar close | The day continued | **Not supported**: swings by year (batch 7, M12) |
| E15 | `img/E15_strength_checklist_failure.png` | Mon 31 Aug 2026 | Strength checklist 7/9 at 15:00 | 14:45 bar close | The day reversed | **Not supported** |

## Using it in Figma
- Every image is 1600 × 900 px with the same layout: title, chart on the left, and a card on the right.
- Drag the `img/` folder onto a Figma page and each file becomes its own image layer. Arrange them as frames on three pages:
  1. Tested setup (E01–E03).
  2. Context (E04–E05).
  3. Book patterns (E06–E15), with success and failure side by side.
- File names sort in reading order.

## Regenerating
- `render/render.py` (drawing helpers) and `render/entries.py` (the entries) rebuild every image from the encoded bar windows.
- Those windows are exported from the browser session and are **not committed** (raw-data rule).
- To add an entry: choose the event in the browser with the same test code, export its window, and add a function call in `entries.py`.

## Not included yet (candidates for version 2)
- Ambiguous cases for each book pattern (for example, events still unresolved at the session end).
- The rejected level ideas (breakout pullback, equal highs/lows, Fibonacci levels).
- 2024–25 examples, to show the same patterns in a different volatility regime.
