# The 10% worth keeping: a critical evaluation of *Trading Price Action: Trends*

**Written 19 Dec 2026, after reading the whole book and testing about 60 of its claims on OANDA:XAUUSD.**

This is not a summary of the book. It's a judgement: which of its ideas genuinely change how you understand markets, which are only the author's beliefs, and which turned out false on gold. Page numbers refer to the printed book; the evidence comes from `tests/` and `CONCLUSIONS.md`.

## How to read the labels
| Label | Meaning |
|---|---|
| **[ESTABLISHED]** | A mathematical fact, or a finding that held on gold in every period we tested (2019–2026), or a result well documented in published research |
| **[AUTHOR]** | Al Brooks' own view or estimate. Untested, or tested and failed (the result is stated) |
| **[OURS]** | My interpretation or hypothesis. Plausible, but not yet proven |

Evidence strength: ●●● strong (all periods, or mathematically certain), ●● moderate (consistent but not formally significant), ● weak or descriptive only, ✗ tested and failed.

---

## Part A — The 10% I would keep, ranked

### 1. The trader's equation: an edge is a number, not a feeling
**The idea.**
- A trade is worth taking only if *(chance of winning × size of the win)* beats *(chance of losing × size of the loss)*, after costs (p. xxiv; p. 44; pp. 292–296).
- Everything else in the book is an attempt to estimate the first term.
- Brooks adds a crucial default: for a move of equal size up or down, the chance is about **50–50 most of the time**. It rises to 60–70% only briefly, in strong spikes (pp. 13–14, 36–37).

**Evidence.**
- [ESTABLISHED ●●●] The equation itself is arithmetic.
- The 50–50 default is the single most strongly confirmed idea in the whole study. Across every equal-distance test in batches 2–9, gold went the book's way **48–52%** of the time.
- The higher odds Brooks attaches to his patterns ("likely" means at least 60%, p. xviii) were **not** found.

**Why it matters.**
- This one idea explains why most of the book's patterns can't be traded as written. If a pattern only moves the odds from 50% to 51%, no reward-to-risk ratio rescues it after the spread.
- It also tells you where an edge *must* come from:
  - a measurably higher win rate;
  - a payoff shape (big winners, small losers) that the market actually delivers;
  - or both.

**How to apply it.**
1. Before any setup, write down the target and stop in ADR units. Read the break-even win rate off the chart in `encyclopaedia/img/K01_traders_equation.png`:
   - at 1:1 you need over 50% (about 52% with gold's spread);
   - at 2:1 you need about 35%.
2. Log the real win rate. The setup has an edge only if it stays above that line in every period you test.

Visual: `K01_traders_equation.png`.

### 2. Volatility has a clock: when gold moves is predictable, which way is not
**The idea.**
- Brooks says repeatedly that time of day matters:
  - most trend days start in the first hour (p. 286);
  - reversals are common in the first hour (ch 23);
  - the opening range sets up the day (p. 355; fig 21.9);
  - reports bring sudden moves (pp. 48, 386).
- He frames these as *directional* clues. Our tests kept the timing but removed the direction.

**Evidence.**
- [ESTABLISHED ●●● for timing; ✗ for direction]
- **Where gold's daily high and low fall:**
  - **23:00–02:00 UK** (the day open and early Asia): about **56%** of daily extreme-hours;
  - **13:00–17:00 (NY):** about **54%**;
  - **London:** only about **17%**.

  A day has two extremes, so the blocks add up past 100%.
- **London's first hour:** London sets *its own* extreme early, 72–84% of the time. But a random path with the same candle sizes does the same, because the biggest candles arrive first. It's mechanics, not a reversal signal (`tests/batch4c_timing_report.md`).
- **How big NY is:** about 0.5–0.7 × ADR. **Monday's NY session is the smallest and Friday's the biggest** in every period (`tests/phase9_range_report.md`).

**Why it matters.**
- A large share of what traders read as "patterns" (first-hour reversals, the opening range, news traps) is really just the volatility clock.
- Once you control for *when* the big candles come, the directional signal disappears. Knowing this protects you from false patterns, and tells you when risk is concentrated.

**How to apply it.** Plan your day around the clock:
- expect the day's extremes at the open and in NY;
- don't read London's early high or low as the day's;
- expect Friday's NY to stretch further than Monday's.

Visual: `E05_context_volatility_clock.png`.

### 3. Let the bar close before you act
**The idea.** In fast markets a bar can change its look in the last moments before it closes, so wait for the close (pp. 52–53).

**Evidence.**
- [ESTABLISHED ●●● for the "wait for the close" half; ✗ for the stop-order half]
- **Waiting for the close helped.** Entering at the **close** of the 15m bar that reclaims the zone beat the other entries in all three periods:
  - against waiting for a 1m confirmation: +0.29 / +0.07 / +0.17 R;
  - against the book's preferred stop order one tick beyond the signal bar: by 0.29–0.50 R, which is worse in every period for the stop order (`tests/batch1_zone_entry_report.md`, Z1 and Z3).
- **The stop order hurt** because it buys after the market has already moved in your favour, which gives away part of the move and adds a fill that random movement doesn't reward (Batch 6, amendment A1).

**Why it matters.**
- The close is the market's settled verdict for that period.
- Acting before it means reacting to noise.
- Acting well after it means paying for confirmation the market doesn't reward.

**How to apply it.** Decide at the bar close, and enter at the close (a market order at or just after it). Don't place stop orders beyond signal bars on gold.

### 4. Size stops to volatility, and never tighten them on a smaller chart
**The idea.** Don't drop to a 1-minute chart to tighten your stop: you'll cherry-pick and get stopped out (pp. 19–20).

**Evidence.** [ESTABLISHED ●●●]
- A stop at the 1m swing was worse than the sweep-extreme stop in every period (−0.26 to −0.38 R; Batch 1, Z2).
- A **fixed stop of 0.15 × ADR** beat the tight sweep stop in 2026, 2024–25 and every year 2019–23 (+0.04 / +0.20 / +0.15 R; `tests/phase8_combo_report.md`).
- This is the one rule change that held up across the whole study.

**Why it matters.**
- A stop has two jobs: to be *beyond the noise*, and to keep the spread small relative to risk.
- Tight stops fail at both. Normal noise hits them, and a 0.6-point spread on a 5-point stop costs about 12% of the risk before the trade starts.

**How to apply it.**
- Measure ADR every day and set the stop distance as a fraction of it (0.15 × ADR was tested).
- If a setup only "works" with a stop smaller than that, it doesn't work.

### 5. Keep exits simple: reward of at least 2 × risk, no partials
**The idea.**
- Brooks advises swings with reward ≥ 2 × risk, expecting a 40–50% win rate (p. 44; pp. 292–296), and warns that scalps where risk exceeds reward need about 70% wins (p. xxi).
- He *also* recommends taking partial profits and moving the stop to breakeven (p. 53).

**Evidence.**
- [ESTABLISHED ●●● for avoiding risk > reward; ●● for the plain 2R]
- The arithmetic of p. xxi is certain: see K01.
- Among the exits tested, none beat a plain 2R target: half off at 1R plus breakeven, trailing stops, and no-target exits (Batch 1, Z9).
- Half off at 1R plus breakeven was **never** better.

**Why it matters.**
- When the direction is close to a coin flip, cutting winners early (partials, breakeven stops) cuts exactly the trades that pay for the losers.
- The partial-profit advice makes trading *feel* better without making it pay better.

**How to apply it.** One target at 2R, one stop. Judge the system on its total R, not on how individual trades felt.

### 6. Context first: "trend or trading range?" before anything else
**The idea.**
- The first question about any bar is whether the market is trending or in a range (p. 36).
- The *same* pattern means opposite things in different contexts. A two-bar reversal up inside a steep bear spike is a one-bar bear *flag*, so you sell below it. At the end of a pullback in a bull trend, you buy above it (pp. 109–110; fig 6.12).

**Evidence.**
- [AUTHOR, ● as an edge]
- We tested many patterns *inside* a defined strong trend (B6, M06, M13a, Z10). Context did not turn them into reliable signals; most were at chance.
- But the principle that **a bar has no meaning on its own** fits every result we got: isolated patterns failed everywhere.

**Why it matters.**
- This is the book's deepest teaching idea. Read the market as a *situation*, not a collection of candle shapes.
- Even where it doesn't produce an edge, it stops you trading pattern names.
- [OURS] An experienced reader may weigh context better than our fixed definitions do. That's exactly what a forward log can show (Part D).

**How to apply it.** Before every session, write one line: trend up, trend down, or range, with the reason (for example, "4H break of structure up; price above the 20-EMA; pullbacks shallow"). Then grade each setup against that line.

### 7. The market cycle: a vocabulary for describing price
**The idea.**
- Trends begin with a **spike** (big bodies, little overlap, urgency).
- They continue in a **channel** that lasts longer than expected, then become a **trading range**, which ends in an opposite spike (pp. 275–277; intro checklists pp. 26–33).
- Feeling **urgency** means trend; feeling **uncertainty** means range (p. 275).

**Evidence.**
- [AUTHOR, ● descriptive; ✗ for the odds attached]
- As a description it fits gold's charts.
- **None of its predictions held:**
  - spikes followed through 48–52% (book: about 60%);
  - channel starts, final flags and third pushes were at chance;
  - range breakouts showed no "80% fail" (Batches 3, 7, 8).

**Why it matters.**
- It's the best map in the book for *talking about* price: it gives you words for what you see.
- The mistake is treating the map as a forecast.

**How to apply it.** Use the phase names in your notes and session plans. Plan scenarios ("if this spike stalls, expect a range"), but size and enter by the tested rules, not by phase odds.

Visual: `K02_market_cycle.png`, plus `E06`–`E13` in `encyclopaedia/`, which pair one success and one failure of each pattern.

### 8. Every setup fails often, so plan for the other outcome first
**The idea.**
- Even good patterns fail about 40% of the time (p. 187). Always have a plan for the opposite outcome (pp. 39–40).
- Patterns evolve: a small flag grows into a bigger one that can break either way (p. 38).

**Evidence.**
- [ESTABLISHED ●●●, in a stronger form] On gold, the patterns failed about **50%** of the time, not 40%.
- The zone setup had losing runs of 8–16 in a row in testing (`practice/PROGRAMME.md`).

**Why it matters.** Most trading damage comes from not expecting failure: oversizing, moving stops, revenge trades. If you *expect* a coin flip, you size for a long losing run.

**How to apply it.** Size so that 15 losses in a row is survivable. Write down what you'll do if the trade fails *before* you enter.

### 9. Extra indicators and Fibonacci add little
**The idea.**
- One chart and a 20-bar EMA are enough; extra indicators, Fibonacci levels and wave counts mostly repeat what price already shows (pp. 9–11; p. 53).
- Don't buy just because of a 38/50/62% retracement (p. 287).

**Evidence.** [ESTABLISHED ●●●] Our 13-year test found the 50% level and the Fibonacci levels held no more often than ordinary levels (`../pwh50_report.md`).

**Why it matters.** Every extra line on a chart creates a reason to trade that doesn't exist. Simplicity is protection against seeing patterns in noise.

**How to apply it.** Remove indicators that you can't show add value in a test.

### 10. Which side of last week will break (our finding, in the book's spirit)
**The idea.**
- Brooks says markets are drawn to magnets: prior extremes, measured moves, ADR (p. 205; pp. 223, 286).
- Most of his specific magnets failed on gold, but one related effect is strong.

**Evidence.**
- [ESTABLISHED ●●● as a description; [OURS] as an extension of the book]
- A week that closes in the **top quarter** of its range sees last week's high taken the following week about **88%** of the time (26 years). A **bottom-quarter** close sees the low taken about 80–85%. Usually only one side breaks, and about half of breaks happen on Monday (`../prev_week_high_low_study_2026-12-12.md`).
- As an *entry filter* it added nothing (Phase 8). The target is often reached quickly and is close to the open.

**Why it matters.** It's a real, durable tendency, and the right use is context and targets, not entries.

**How to apply it.** In the Sunday plan, mark the likely side and treat it as the week's first target. Don't buy the open just because of it.

Visual: `E04_context_weekly_prior.png`.

---

## Part B — Every major idea ranked
Importance = how much it changes your understanding. Practical value = how directly it changes a decision.

| Rank | Idea | Pages | Label | Evidence | Importance | Practical value |
|---|---|---|---|---|---|---|
| 1 | Trader's equation; the 50–50 default | xxiv, 13–14, 36–37, 44 | ESTABLISHED | ●●● | Very high | Very high |
| 2 | Volatility timing (when, not which way) | 48, 286, 355, 386 | ESTABLISHED (reframed) | ●●● | Very high | High |
| 3 | Wait for the bar close; enter at the close | 52–53 | ESTABLISHED (close) / ✗ (stop entry) | ●●● | High | High |
| 4 | Volatility-sized stops; never tighten on 1m | 19–20 | ESTABLISHED | ●●● | High | High |
| 5 | Reward ≥ 2R, no partials | xxi, 44, 292–296 | ESTABLISHED (math) / ●● (exit) | ●●–●●● | High | High |
| 6 | Context first: trend or range | 36, 109–110 | AUTHOR | ● | Very high | Medium |
| 7 | Market-cycle vocabulary | 26–33, 275–277 | AUTHOR | ● descriptive | High | Medium |
| 8 | Expect failure; plan the other side | 38–40, 187 | ESTABLISHED | ●●● | High | High |
| 9 | Skip extra indicators and Fibonacci | 9–11, 53, 287 | ESTABLISHED | ●●● | Medium | Medium |
| 10 | Weekly-range break by close position | (in the spirit of 205, 223) | OURS | ●●● descriptive | Medium | Medium |
| 11 | Institutions, traps, "trapped traders" | 2–4, 42–43, 106 | AUTHOR | Untestable from price | Low | Low |
| 12 | Second entries beat first entries | 177 | AUTHOR | ✗ (second sweeps worse in every period; M05 reversed) | — | Discard |
| 13 | 80% of reversals in trends fail / 80% of range breakouts fail | 22, 243 | AUTHOR | ✗ (chance rate) | — | Discard |
| 14 | Spikes follow through about 60% | 37 | AUTHOR | ✗ (48–52%) | — | Discard |
| 15 | Measured moves, three pushes, final flags, climax counts, channel start | 135–151, 209–228, 283 | AUTHOR | ✗ | — | Discard |
| 16 | Signal-bar rules (two-bar, inside/outside, ii, reversal-bar quality) | 101–170 | AUTHOR | ✗ (the shaved-close bar passed but is tiny, ≈ +0.01) | — | Discard |
| 17 | Strength checklist predicts the day | 26–33, ch 19 | AUTHOR | ✗ (swings by year) | — | Discard |
| 18 | Wait 1–2 bars after reports | 48, 386 | AUTHOR | ✗ (no difference) | — | Neutral |

---

## Part C — What the book gets wrong, in one paragraph
- The book attaches **probabilities** to its patterns: "likely" means at least 60% (p. xviii), "80% fail", "60% follow-through", and "many patterns have a 70%+ success rate" (p. 53).
- These are the author's estimates from reading charts by eye. On gold, measured against random movement over seven years, they come out at about 50%.
- Most of the patterns are real *shapes*; they just don't carry the *odds*.
- So keep the language (spike, channel, two legs, trapped traders as a way to describe a failed move) and throw away the numbers.

---

## Part D — How a professional researcher would build a measurable edge from the 10%
The kept ideas don't give an edge on their own. They give the **method** for finding one, and they rule out the places where it isn't.

### The method (the trader's equation made operational)
1. **One idea, written as a rule** before looking at results: what you see, when you act, the target, the stop, and the costs.
2. **Check it on random prices first.** If it "wins" on random data, the rule has a flaw. This study caught six such flaws.
3. **Compare it with chance from the same point** (K01's line), not with "it won 60%".
4. **Three separate periods, and the same sign in all three.** One good year proves nothing: the strength checklist looked strong in 2024–25 and reversed in 2026.
5. **After costs, at realistic stop sizes.**
6. **Forward-test before real size.**

### Where an edge could still exist (ranked research directions; all [OURS] unless marked)
| # | Direction | Why it's plausible | How to measure it | Stop researching it if |
|---|---|---|---|---|
| 1 | **Your own discretionary reading** (context, the market cycle, the quality of the zone) on top of the tested mechanics | Our rules are mechanical approximations; a skilled reader may filter better (idea 6) | The forward log in `practice/PROGRAMME.md`: after 100+ logged setups, is your win rate above the K01 line for the setup's reward ÷ risk, in two halves of the log? | After 100 setups the win rate is at or below the line |
| 2 | **Higher timeframes:** weekly and monthly trend persistence in gold | Outside research documents "time-series momentum": an asset's past 12-month return predicts its next returns, across commodities and other futures, over decades [ESTABLISHED externally]. It has weakened since 2009 in commodities. Our tests were intraday, where trends showed no persistence | Long when the 12-month return is positive, flat or short otherwise, on gold's daily history. Compare with buy-and-hold after costs, in three separate eras | It doesn't beat buy-and-hold in at least two of three eras |
| 3 | **Volatility-timed participation:** trade the same setup only in the high-activity windows (23:00–02:00, 13:00–17:00) | Timing is real (idea 2). Bigger ranges make a 2R target reachable more often | R per trade by time window, with the same rules, over three periods | No window beats the others consistently |
| 4 | **Weekly levels as targets for trades in the trend's direction** | The close-position effect is strong (idea 10), and a daily close beyond the level was followed by continuation about two-thirds of the time (descriptive) | A pre-registered trade after a daily close beyond PWH/PWL, with a 0.15-ADR stop and a fixed target, after costs | Expectancy ≤ 0 in any of three periods |
| 5 | **Exit timing by the clock** (for example, closing at the end of NY rather than by a fixed target) | NY carries most of the day's range; the close of NY ends the volatile block | Compare with the plain 2R exit on the same entries | It doesn't beat 2R in all three periods (exits have failed before: Z9) |

---

## Part E — How to master it (not just finish it)
1. **Learn the vocabulary by describing, not predicting.** Do drill 1C in `practice/PROGRAMME.md`: replay NY sessions bar by bar and name each bar's role (trend bar, doji, spike, channel, pullback) without guessing the next one.
2. **Learn the clock.** Do drill 1B until you can say, before the day starts, where its high and low are most likely to form.
3. **Learn the arithmetic.** For every trade idea, write the reward ÷ risk and read the break-even win rate off K01, before the chart can talk you into it.
4. **Learn to distrust good-looking examples.** For each pattern in `encyclopaedia/`, study the success and the failure side by side and notice that they look alike at the point of decision. That is what "50–50" looks like on a chart.
5. **Then test yourself.** Keep the forward log. Your own numbers, measured the same way as here, are the only route to a real edge.

---

## Sources
- *Trading Price Action: Trends*, Al Brooks (Wiley). Page references are to the printed edition; notes are in our own words in `notes/`.
- Our tests: `tests/batch1`–`batch9`, `phase8`, `phase9` reports; `REJECTED_HYPOTHESES.md`; `CONCLUSIONS.md`; `../prev_week_high_low_study_2026-12-12.md`; `../pwh50_report.md`.
- Moskowitz, T., Ooi, Y. H. and Pedersen, L. H. (2012). *Time Series Momentum.* Journal of Financial Economics 104(2), 228–250. https://papers.ssrn.com/abstract=2089463
- Hurst, B., Ooi, Y. H. and Pedersen, L. H. (2017). *A Century of Evidence on Trend-Following Investing.* Journal of Portfolio Management. https://fairmodel.econ.yale.edu/ec439/hurst.pdf
