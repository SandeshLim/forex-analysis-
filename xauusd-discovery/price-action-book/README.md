# Price-action book project (Al Brooks, *Trading Price Action: Trends*, Wiley 2012)

> **Final conclusions (19 Dec 2026): see `CONCLUSIONS.md`.** Every testable claim has been tested on OANDA:XAUUSD.

**Goal:** turn the book into measurable, tested knowledge for OANDA:XAUUSD, and record what fails as clearly as what works.

**Rules for this folder**
- **Copyright.** The book is not stored here: no PDF, no extracted text, no long quotations. Notes are written in our own words, with page and figure references so the user can check them against their own copy.
- **Page references** are the book's printed page numbers. The PDF page number is the printed page + 32.
- **Every claim is labelled with its source:**
  - [AUTHOR] the book teaches it.
  - [INTERP] our interpretation.
  - [OBS] something seen on gold charts, not tested.
  - [TEST] a result from our own historical test, with a link to the test file.
- **Testing rules.** Tests follow the same rules as our earlier studies:
  - definitions are pre-registered before any result is seen;
  - data is split in time order into discovery, validation and untouched holdout;
  - costs are included;
  - results are compared against benchmarks;
  - no look-ahead.
- **Raw bars are never committed.**

## Layout
| Path | Contents |
|---|---|
| `INVENTORY.md` | Chapter inventory, with page ranges, size and figure counts |
| `ROADMAP.md` | Research phases and what each one delivers |
| `PROGRESS.md` | Coverage register, updated after every reading or testing session |
| `notes/` | Chapter-by-chapter knowledge extraction (deliverable 1) |
| `tests/` | Pre-registered protocols and results (deliverables 4, 9 and 11) |
| `encyclopaedia/` | Visual setup references, organised for Figma (deliverable 5) |
| `framework/` | Prediction framework, playbook and checklists (deliverables 7, 8 and 12) |
| `practice/` | Bar Replay exercises and the education programme (deliverable 10) |
