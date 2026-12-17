# Phase 5: Synthesis and ranking (17 Dec 2026)

**Source:** all reading notes in `notes/` (glossary, introduction, Part I intro, ch 1–26), about 160 raw candidates.
**Output:** 40 merged hypotheses (M01–M22, Z1–Z10, B1–B8) and a list of ideas we won't test.

**How to read this file:**
- Every claim is the **author's** unless marked **[INTERP]** (our reading).
- **Nothing here is a tested result yet.** Results come in Phases 6–7, with pre-registered definitions and discovery / validation / untouched-holdout data.

## 1. How candidates were ranked
Each merged hypothesis gets three scores (1–3). It is **not** ranked by how confident the author sounds.

| Score | 3 | 2 | 1 |
|---|---|---|---|
| **T – testability** | Mechanical definition possible; enough events in our data | Definition needs judgement calls we can fix in advance; moderate sample | Subjective geometry or rare events; small sample |
| **U – usefulness to the user** | Changes how the user trades gold sessions or uses the zones | Useful context or filter | Mostly bar-level detail, small expected effect |
| **R – author repetition** | Stated in 4+ chapters | 2–3 chapters | 1 chapter |

**Priority = T × U.** Ties go to whichever links to our earlier research, because then a result connects to what we already know. R is shown for context only: a claim the author repeats is not more likely to be true, only more central to his method.

## 2. Data we have (constrains every test)
| Timeframe | OANDA:XAUUSD history available | Notes |
|---|---|---|
| Daily | 2000 → now | 26 years; used in PWH/PWL phase 2 |
| 4H | 2014 → now | about 12 years |
| 1H | Jan 2023 → now | about 4 years (1,019 trading days in the PWH study) |
| 15m | Feb 2026 → now (live chart) | **Jul–Dec 2026 has already been used heavily** (session-level, Fibonacci and failed-retest studies, zone backtests) |
| 5m | Aug 2026 → now | about 4.5 months |
| 1m | about 3 weeks live | **Bar Replay** reaches 1m back to 2008 in ~3.5-week windows (DATA_ACCESS 25 Nov) |

**Consequences for the test design** [INTERP]:
- **Data we have already looked at can't be the holdout.** Jul–Dec 2026 15m is *discovery only* for anything session-based.
- **Untouched holdout for intraday tests:** older periods loaded through Bar Replay, e.g. 15m windows from 2019–2022, never used before. Each 15m replay window should hold about 20k bars (about 10 months; **to be verified**). Alternatively a forward window fixed in advance (2027).
- **Tests that only need 1H / 4H / daily** can use the standard split: discovery ≤ 2020 (4H/daily) or 2023–mid 2024 (1H), validation next, holdout most recent. They don't depend on Bar Replay, which makes them cheapest and most reliable. **Prefer them first.**
- 5m-specific claims (most of the book's bar-level detail) can only be tested on 15m/1H here, or on Bar Replay windows. We will say so in each result.

## 3. Tier A: test first (priority 9, or 6 with a direct link to our research)

| ID | Hypothesis (one line) | Merged from | Data / TF | T | U | R | Link to our research |
|---|---|---|---|---|---|---|---|
| **Z4** | At primary zones, a **second sweep beyond the first sweep's extreme, then a reclaim,** beats the first sweep-and-reclaim | TTT; ch 10, ch 17 | 15m + 1m (or 15m only) | 3 | 3 | 3 | Our live entry rule |
| **Z1** | Entering **after** the 15m reclaim close beats entering earlier on 1m (ch 8: "wait for the close") | WW | 15m + 1m | 3 | 3 | 2 | Our live entry rule |
| **Z3** | The **1m confirmation step** (lower high / higher low) adds expectancy over a 15m-only entry (author: don't trade the 1m) | ch 16, ch 8 fig 8.1 | 15m + 1m | 3 | 3 | 2 | Our live entry rule |
| **Z2** | Stop placement: sweep extreme + 0.5% ADR vs the 1m swing vs the far side of the 15m signal bar | YY | 15m + 1m | 3 | 3 | 2 | Our live entry rule |
| **Z9** | Exit rules on the same entries: fixed 2R / half at 2R + trail / half at 1R + breakeven / hold to the session end | T106, AA | 15m | 3 | 3 | 2 | Our live entry rule |
| **Z5** | A **fast, large-bar approach** into a zone reverses *more* often than a slow approach (vacuum effect) | LLL; ch 15, 18, 21 | 15m | 3 | 3 | 3 | Zone backtest (Sep–Nov) |
| **Z6** | **Many touches / equal highs or lows** at a level in a short span → it eventually **breaks** | GGG, KK; ch 13, 21 | 15m / 1H | 3 | 3 | 2 | Our untested "equal highs/lows" flag; 15 Dec review |
| **Z8** | The **first** retest after a 4H BOS beats later retests | VVV, Q; Part III intro, ch 23 | 1H / 15m | 3 | 3 | 3 | Our 4H BOS trend rule |
| **M09** | After a **failed range breakout** (close back inside), price reaches the range **midpoint**, then the **opposite boundary** | OOO, T102; ch 15, 22 | Daily / 1H / 15m | 3 | 3 | 3 | **PWH/PWL: back inside → mid 61%** |
| **M01** | **"80% of trend-reversal attempts fail" and "80% of range breakouts fail"**, with fixed definitions | T, QQQ, WWW, Z; ch 13–15, Part III | 1H / 4H (+ 15m) | 3 | 3 | 3 | Failed-retest backtest (negative) |
| **M05** | **First vs second** counter-trend entry after k consecutive trend bars, and the "good fill, bad trade" price check | AAA, ZZ, CC; ch 10, 16, 17 | 1H / 15m | 3 | 3 | 3 | — |
| **M14** | **Opening-range size** (first hour / session-ADR) predicts session type (range expansion, trend vs range) | T112, RR, VV, T115; ch 21–24 | 15m (+ 1H, coarse) | 3 | 3 | 3 | Session studies (5 Dec) |
| **M15** | The session's **high or low forms in its first bars** more often than a **random-walk null** predicts (author: about 50% in 5 bars, about 90% in the opening range) | DDD, T120; ch 12, 23 | 15m / 5m | 3 | 3 | 2 | Session studies (5 Dec) |
| **M16** | **Trend resumption:** a strong first-hour move → a ≥ 2h range → a late breakout with the first move, second leg ≈ first leg, often after a fake break against it | T125, R, T116; ch 22–25 | 15m / 1H | 3 | 3 | 3 | User's London → lull → NY view |
| **M21** | Once the move from the session or day open reaches **about 1 × ADR**, a retracement becomes more likely than continuation | HHH; ch 13 fig 13.6 | 1H / 15m | 3 | 3 | 1 | Our ADR-scaled zones |

## 4. Tier B: test after Tier A (priority 6)

| ID | Hypothesis | Merged from | Data / TF | T | U | R |
|---|---|---|---|---|---|---|
| **M02** | **Equidistant-move odds by regime:** P(+k·ATR before −k·ATR, with the trend) is about 60% in spike phases and about 50% in ranges | YYY; Part III, ch 21, 22 | 1H / 15m | 3 | 2 | 3 |
| **M03** | **Two-leg rule:** a counter-trend break or climax is followed by ≥ 2 legs *or* ≥ 10 bars (tested separately), and the extreme is tested again after a trend-line break | T111, FFF, A, W; ch 13, 20, 21 | 1H / 4H | 2 | 3 | 3 |
| **M04** | **Climax sequence:** the 1st, 2nd and 3rd consecutive climax bars in one leg → correction size; exhaustion more likely after ≥ 10 and ≥ 30 trend bars | NN, W′, MM, U; ch 6, 10, 18, 21 | 1H / 15m | 3 | 2 | 3 |
| **M06** | **Join strong momentum:** enter after N non-climactic with-trend bars, the high 1 / low 1 in a spike, or the close of a spike bar | BBB, GG, RRR, SSS; ch 6, 11, 16, 18 | 1H / 15m | 3 | 2 | 3 |
| **M09b** | Range re-entry goes right through to the other side (two-range "trending trading range" sessions) | ch 22 | 15m | 3 | 2 | 2 |
| **M11** | **20-gap-bar setup:** a limit at the EMA20 after 20+ bars away from it → a retest of the extreme; also the first bar closing beyond the EMA | T103, T104; ch 6, 7, 11, 18, 19, 23 | 1H / 15m | 3 | 2 | 3 |
| **M12** | The **signs-of-strength checklist** (≈ 10 features at a fixed time in the session) predicts the rest of the session better than plain momentum | T108, D, V, S, F, I, T114, EEE; Intro, ch 19 | 15m / 1H | 2 | 3 | 3 |
| **M18** | Breakout of a **strong first 15m bar** of London / NY, either direction (with the "reverse if stopped next bar" variant) | T122; ch 23 | 15m | 3 | 2 | 1 |
| **M19** | **Follow-through days:** a strong trend day (or late-reversal day) → the next day closes the same way more often than the base rate | XXX, T124; Part III, ch 24 | Daily / 1H | 3 | 2 | 2 |
| **M07** | After a **channel** (spike-and-channel) breaks, price returns to the **channel's start** within 1–2 sessions | Y, MMM; ch 1, 15, 21 | 1H / 15m | 2 | 3 | 3 |
| **M08** | **Measured moves** (spike height, channel height, range height): hit rate vs a placebo distance, *and* reversal rate at the target (kept separate) | PP, NNN, E, X; ch 6, 15, 21, 22 | 1H / 15m | 2 | 3 | 3 |
| **M10** | **Final flag / tight range after a ≥ 10-bar trend:** its with-trend breakout reverses; 3+ large overlapping bars at the EMA trap breakouts | QQ, EE; ch 5, 6, 7, 15 | 15m / 1H | 2 | 3 | 3 |
| **Z7** | **Flip / breakout-pullback entries** at broken 1H levels vs our sweep-and-reclaim | UUU; ch 17, 18 | 15m | 3 | 2 | 2 |
| **M17** | **Small-pullback sessions:** a later pullback of 1.5–2× the largest earlier one, then the trend resumes to a new extreme; limit buys at a fraction of the largest pullback | T119, T105, T107; ch 18, 23 | 15m | 2 | 3 | 2 |
| **B7** | Signal-bar and entry-bar **close quality** (close position, body) and the next bar's close → reaching 2R | H, T, XX, FF; ch 1–5, 8 | 15m | 3 | 2 | 3 |
| **B8** | **Three pushes / shrinking stairs** → a trend-line break or counter-trend BOS; the correction lasts about ⅓ of the pattern's bars | KKK, T127, T123; ch 15, 21, 24, 26 | 1H | 2 | 3 | 3 |

## 5. Tier C: later or for falsification value (priority ≤ 4)

| ID | Hypothesis | Merged from | T | U | Why lower |
|---|---|---|---|---|---|
| **M13** | Counter-intuitive claims: high-quality with-trend signals do *worse* in strong trends; the biggest bar of a trend session is often counter-trend; quiet starts lead to big trends | BB+, T109, T110, BB | 2 | 2 | Worth it as **falsification tests** of the author's model; small direct use |
| **M20** | Last-hour drift with the daily trend (21:00–22:00 UK) | ZZZ | 3 | 1 | Gold's daily close is thin with wide spreads; probably eaten by costs |
| **M22** | Unusually small late range (≤ 10th percentile) → expansion before the close | T118 | 3 | 1 | Mechanically almost certain; only the size matters |
| **Z10** | Counter-trend zone exception: fade on a strong trend day only after a trend-line break + strong reversal bar | ch 17 | 2 | 2 | Rare events |
| **B1** | Two-bar reversal: entry beyond **both** bars when overlap is > 75% | HH | 3 | 1 | Bar detail; 5m-native |
| **B2** | Outside-bar breakout entries are negative; ioi failure by inside-bar size and location; counter-trend outside bar → second leg | SS, TT, UU | 3 | 1 | Bar detail |
| **B3** | Inside bar after a breakout bar: colour against vs with → failure | II, K | 3 | 1 | Bar detail |
| **B4** | ii breakouts: with- vs counter-trend × location in the day's range | JJ | 3 | 1 | Bar detail |
| **B5** | Micro equal highs/lows inside a spike → continuation | KK (micro) | 2 | 1 | Covered by Z6 at the useful scale |
| **B6** | Shaved bars: continuation in a trend, trap in a range | LL | 3 | 1 | Bar detail |
| — | Channel-line overshoot: first vs second | III | 1 | 1 | Channel geometry is subjective |
| — | Late-session counter-move (11:00–12:00 Pacific equivalent) | R, T116 | 2 | 2 | Partly inside M16; gold-time window must be fixed first |
| — | Entry delay after US 13:30 releases | T121 | 3 | 2 | Needs a release calendar; do later |

## 6. Not testable from our data (record only)
- **Institutional narratives:** institutions creating traps, smart money waiting at channel lines, "programs", hedge-fund redemptions, puts expiring.
  - We cannot see who trades. We test the **price behaviour** the stories predict, never the story itself.
- **Tick volume huge at turns** (JJJ). Descriptive at best: OANDA tick volume isn't traded volume. Our earlier result was that high tick volume is not a profitable entry factor.
- **Mindset and management rules:**
  - inverted-chart check;
  - late-entry sizing;
  - "long or flat in a bull trend";
  - no regression-to-the-mean thinking;
  - no more than 2–3 counter-trend trades a day;
  - "if you keep losing one way, the market is trending the other way";
  - don't change your plan mid-trade.
  - These go into the **mentoring programme** (Phase 11), not the backtests.
- **The author's base rates as such.** We'll compare against them where a test produces the matching number. Examples: "about 20% of days trend from the open", "fewer than 5% of bars are spikes", "about 40% of good patterns fail", "directional certainty 50–60%". **We don't treat them as targets.**

## 7. Agreement and conflict with our earlier research
| Our finding | What the book says | Status |
|---|---|---|
| Touch entries lost (−27R / 165); sweep-and-reclaim made money (+17R / 73) | Ch 17: on range days, prior swing breakouts fail → fade the failure, not the touch | **Agrees.** Our sample is small; Z1–Z5 and Z9 refine it |
| Secondary zones no better than random bands | The book has no zone-strength concept; it judges each level by context and second signals | Neutral |
| The 50% / Fibonacci levels are not special (4H and 1H; session Fibonacci) | "Don't buy just because it's down 38/50/62%" (p. 287) | **Agrees** |
| PWH/PWL: a daily close back inside → mid 61%; no tradeable edge after costs | Failed breakout → test of the other side / midpoint (ch 15, 22) | Agrees on direction. **M09 extends it to the opposite boundary and to intraday ranges** |
| Failed-retest backtest (NY, Jul–Dec 2026): all variants negative | Second entries and failed failures are the author's best setups | **Conflict to resolve.** Our variant B was close to a failed failure and still lost. M05 / Z4 must check whether the difference is the definition, the stop size (our risk was about 15–22 pts), or simply that gold behaves differently |
| Generic factors (rejection close, NY session, sweep, high tick volume) not profitable after costs | The author stresses context over single factors | Consistent. Every test must include a **cost-adjusted, context-free benchmark** |
| Live logger (exploratory, no costs): fading a break of a session extreme lost (the breaks continued) | "Most breakouts fail" | **Conflict.** On gold, early breaks of session extremes may *continue* more often than the author's 80% suggests. M01 is the decisive test |

## 8. The author's day types mapped to gold sessions (input to the Phase 10 framework)
[INTERP]: a session is treated as a "day".
- **Sessions:** Asia 00–07, London 08–12, NY 13–17 UK.
- **Opening range** = the first 60 minutes of the session.
- **Session-ADR** = the 14-session average range of that same session.

| Book day type | Mechanical label (draft, to be fixed in Phase 6) | Book's frequency claim |
|---|---|---|
| Trend from the open / small pullback | One extreme within the first 20% of session bars; close within 20% of the other extreme; max pullback ≤ 0.3 × session-ADR | about 20% of days; small pullback once or twice a month |
| Spike and channel | Opening spike (≥ 3 with-trend bars, little overlap) then a channel; final close beyond the spike's end | "the most common trend type" |
| Trending trading range | Opening range ⅓–½ session-ADR; a breakout leads to a second range; little overlap between the two ranges | about 2× as common as spike-and-channel |
| Reversal | The first ⅔ trend one way; the last ⅓ retraces beyond the session open | "most start as trending trading range days" |
| Trend resumption | A strong first hour, a ≥ 2h range, then a late breakout with the first move | best forms a couple of times a month |
| Stairs | ≥ 3 overlapping trending swings | — |
| Trading range | None of the above; close near the middle | "most days" |

This labelling lets us answer two framework questions on gold:
1. How often does each type occur in each session?
2. How early can it be recognised (M12, M14)?

## 9. Proposed test order (Phase 6 protocols, then Phase 7 runs)
1. **Batch 1 (zone-method refinements):** Z1, Z2, Z3, Z4, Z5, Z9 on the same signal set.
   - One signal generator, several entry, stop and exit variants. Report every variant, not just the best.
   - Our existing zone code can generate them historically.
   - Holdout: Bar Replay 15m + 1m windows from an untouched year.
2. **Batch 2 (levels and ranges):** M09, Z6, Z8, M21.
   - Mostly 1H and daily, so long history and a clean holdout.
3. **Batch 3 (the book's core claims):** M01, M02, M03, M05.
   - 1H/4H first (long history), then 15m.
4. **Batch 4 (session structure):** M14, M15, M16, plus the day-type labeller (section 8).
   - 15m discovery on 2026 data; holdout via Bar Replay 2019–2022.
5. **Batch 5:** Tier B items in priority order, then Tier C.

**Rules for every test** (from the master brief):
- Pre-register definitions before looking.
- Discovery / validation / untouched holdout.
- Costs included (spread + slippage, fixed in the protocol).
- Benchmarks:
  - (a) the same rule on random or shifted levels or times;
  - (b) a trend-following baseline;
  - (c) a volatility-matched random entry.
- Report n, win rate, average R, expectancy, profit factor, max drawdown, and the split by session and year.
- **Try to disprove first.** Report negative results plainly.
- No real-money trades.
