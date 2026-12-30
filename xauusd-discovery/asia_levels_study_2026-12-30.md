# Asia high / mid / low: how London and NY behave around them (OANDA:XAUUSD, 2026)

**Status: discovery (2026 only), descriptive. 19 Dec – 30 Dec work log: requested by the user on 30 Dec after the 29 Dec review.**

**Data:** live 15m bars, 1 Feb – 29 Dec 2026, **232 complete trading days**. UK time.

**Definitions:**
- **Asia** = the 00:00–06:59 bars.
  - **AH** = Asia high; **AL** = Asia low; **AM** = (AH + AL) / 2.
- **London** = 08:00–11:59; **NY** = 13:00–16:59; the **day** ends at 22:00 (17:00 New York).
- **London outcome:** took AH only, took AL only, took both, or took neither.
  - **Accepted** = London *closed* (11:45 bar) beyond the extreme it took.
  - **Rejected** = London took the extreme but closed back inside the Asia range.
- **Comparison:** 200 sign-flip copies, where each bar keeps its time and size but gets a random direction (the method from batch 4c). They show what candle sizes and timing alone produce.
  - p = the share of copies at least as far from their average as the real value.
- **About 30 numbers are compared**, so one or two "p < 0.05" results are expected by chance alone.

## 1. What London does with the Asia range
| London outcome | 2026 | Random copies |
|---|---|---|
| Took AH only | 29% | 34% |
| Took AL only | 36% | 34% |
| Took both | 2% | 2% |
| Took neither (stayed inside) | 33% | 30% |

London took one side of Asia on about two days in three, exactly what random paths with gold's candle sizes produce. **Taking an Asia extreme is mechanics, not a signal.**

## 2. After London takes one side (151 days)
| | All one-sided days | London **accepted** (closed beyond), 81 days | London **rejected** (closed back inside), 70 days |
|---|---|---|---|
| NY moves against London's break | 42% (random 49%, p 0.02) | **37%** (random 50%, p 0.02) | 47% (random 49%) |
| The rest of the day takes the *other* Asia extreme | 21% (random 28%, p 0.06) | **9%** (random 18%, p 0.03) | 36% (random 39%) |
| The day closes back on the other side of AM | 18% (random 27%, p 0.01) | **9%** (random 19%, p 0.01) | 29% (random 37%, p 0.10) |
| The day closes beyond the extreme London took | 61% (random 53%, p 0.03) | 72% (random 63%, p 0.11) | 49% (random 40%, p 0.18) |

**By side** (2026 was a strong down year: NY closed up on only 42% of days):

| | NY reverses | Other Asia side taken | Back past AM | Closes beyond the extreme |
|---|---|---|---|---|
| AH accepted (34 days) | 50% | 12% | 18% | 59% |
| AH rejected (34) | 56% | 41% | 32% | 50% |
| AL accepted (47) | **28%** | **6%** | **2%** | **81%** |
| AL rejected (36) | 39% | 31% | 25% | 47% |

**By 4H trend at 08:00:**
- **London's break with the trend and accepted** (52 days): NY reversed 38%, the day went back past AM 8%.
- **Against the trend and accepted** (28 days): NY reversed 36%, back past AM 11%.
- Trend alignment did *not* explain the effect.

## 3. Where London closes relative to AM
| London close | NY closes up | Day closes above AM |
|---|---|---|
| Above AM | 50% (random 50%) | 72% (random 70%) |
| Below AM | **34%** (random 50%, p < 0.01) | **19%** (random 31%, p < 0.01) |

The lopsidedness (only the "below AM" side differs from random) matches the 2026 down-drift, so it's probably the year's trend rather than a rule.

## 4. Reading it (interpretation)
1. **Acceptance matters more than the sweep.** When London closes *outside* the Asia range, the other side of Asia was reached later that day only about 1 day in 10 (random paths: about 1 in 5), and price rarely closed back past AM. Both sides show it, but the downside more strongly in this down year.
2. **A rejected sweep (London pokes through, then closes back inside) is a coin flip.** NY reversed 47% of the time against 49% for random paths. This agrees with the book tests and the zone research: fading a sweep isn't an edge on its own; it needs the zone and trend confluence of the playbook.
3. **29 Dec was a rejected AH day.** London took AH and closed at 3590, below AH (3619.5) and below AM. The rest of the day then took the AL, which happens on about 41% of rejected-AH days. That's common, not unusual.
4. **The NY-direction effects look like the 2026 down-drift.** They need checking in up years before being trusted.

## 5. What needs checking before this is used
These claims are set out in `asia_levels_validation_protocol.md`. They will be tested on 2024–25 (up years) and on 2019 and 2021–23 (holdout), with the same definitions.
