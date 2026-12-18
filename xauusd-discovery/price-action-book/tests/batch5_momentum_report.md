# Batch 5 report: follow-through days, the 20-gap-bar setup, and first-bar breakouts

**Protocol:** `batch5_momentum_protocol.md`. **Code:** `batch5_momentum_code.js`.
**Run:** 18 Dec 2026, about 10:50 UK, on data already in the browser. The chart wasn't touched.
**Holdout:** M18's (new 2022/23 loads) not opened. M19's and M11's holdout periods are shown below as exploratory only, since neither passed validation.

| Test (book claim) | Discovery | Validation | Verdict |
|---|---|---|---|
| **M19:** after a strong trend day (range ≥ ADR, body ≥ 70% of range), the next day closes the same way more often than usual | 2005–12: n 315, 53.0% vs base 50.7% (+0.023, p 0.41) | 2013–19: n 237, **39.2%** vs 50.0% (**−0.107**, CI −0.158 to −0.056, p 0.001) | **Not supported.** The sign flips: in 2013–19, strong days were followed by a *reversal* more often than usual |
| **M11:** after 20+ 4H bars without touching EMA20, the first touch leads to a retest of the trend extreme (before a 1 ATR break below the EMA) more often than chance | 2014–18: n 64, 35.9% vs p0 34.0% (+0.019) | 2019–22: n 51, 34.3% vs 35.1% (−0.008) | **Not supported** |
| **M18:** breakout of a strong first 15m bar (08:00 London, 13:00 NY) runs one bar-range before failing back to the bar's other end | 2026: n 123, 42.7% vs 50% (−0.073, p 0.10) | 2024–25: n 233, 56.0% vs 50% (+0.060, p 0.058) | **Not supported** (sign flips) |

**Exploratory:**
- **M19, the next day going with a strong day, by period** (vs base rate about 50%):

  | Period | Next day with the strong day |
  |---|---|
  | 2005–07 | 51.9% |
  | 2008–10 | 52.6% |
  | 2011–13 | 49.0% |
  | 2014–16 | 40.2% |
  | 2017–19 | 39.4% |
  | 2020–22 | 53.6% |
  | 2023–25 | 47.3% |
  | 2026 | 38.5% (n 39) |

  No stable follow-through. There were mean-reverting stretches (2014–19, 2026) and neutral ones.
- **M11 on 1H** (2023–26): n 196, 31.4% vs 32.1%. **On 4H in 2023–26:** +0.022 (p 0.72).
- **M18 by session:** London −0.08 (2026) / +0.09 (2024–25); NY −0.07 / +0.03.

## Reading
- The book's "follow-through day" idea doesn't hold on gold daily bars over 21 years.
- Its favourite trend-pullback setup (the 20-gap-bar test of the EMA) behaves like a random walk on 4H and 1H.
- Strong opening-bar breakouts are coin flips.
- Together with Batches 1–4c, **no directional price-action rule from the book has shown an edge on OANDA:XAUUSD.**

> **Note (18 Dec, Batch 6 A1):** the M18 measure has a small positive bias from the stop-entry fill bar (up to about +0.05 on random walks). The validation +0.060 is probably mostly this bias. The verdict is unchanged.
