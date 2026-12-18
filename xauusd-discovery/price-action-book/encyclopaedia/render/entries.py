import json, sys
sys.path.insert(0, "/tmp/encr")
from render import *

S = open("/tmp/enc/all.txt").read()
blobs = {}
for seg in S.split("#")[1:]:
    k, v = seg.split("~", 1); blobs[k] = v
META = {m["n"]: m for m in json.load(open("/tmp/encr/meta.json"))}
GAPS = json.load(open("/tmp/encr/gaps.json"))
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/encr/out"
import os; os.makedirs(OUT, exist_ok=True)
D = lambda b: b["u"].strftime("%a %d %b %Y")
HM = lambda b: b["u"].strftime("%H:%M")
END = lambda b: (b["u"] + dt.timedelta(minutes=15)).strftime("%H:%M")
log = {}

def save(fig, name):
    fig.savefig(f"{OUT}/{name}.png", dpi=100); plt.close(fig)

def first_idx(B, h, m=0):
    for i, b in enumerate(B):
        if b["u"].hour == h and b["u"].minute == m: return i
    return 0

# ---------- setups ----------
def setup(n, code, label, verdict):
    m = META[n]; B = decode(blobs[f"e{n}"], 900, GAPS[f"e{n}"]); ri = m["ri"]; d = m["dir"]
    i13, i17 = first_idx(B, 13), first_idx(B, 17)
    sw = min(range(i13, ri + 1), key=lambda i: B[i]["l"]) if d > 0 else max(range(i13, ri + 1), key=lambda i: B[i]["h"])
    r, k = res(B, ri + 1, m["tg"], m["st"]); tex = next((i for i in range(ri + 1, len(B)) if B[i]["t"] >= B[ri]["t"] + 900 + 8 * 3600), len(B) - 1)
    if k is None or k >= tex: k = tex - 1; how = "time exit (8 h)"
    else: how = "target" if r == 1 else "stop"
    side = "BUY" if d > 0 else "SELL"
    fig, ax = base(B, f"{code[:3]} · Tested setup: {label}", f"{D(B[ri])} · NY session · trend-aligned primary {side.lower()} zone, sweep and 15m reclaim", "15m",
                   "Rule: playbook section 4 (Phase 8 version: fixed 0.15 × ADR stop, 2R target, NY only). Result after 0.6-point cost.", levels=(m["st"], m["tg"]))
    zone(ax, m["z"], d, i13 - 0.5, i17 - 0.5, f"Primary {side.lower()} zone core {m['z'][2]:.1f}–{m['z'][3]:.1f}")
    ys = B[sw]["l"] if d > 0 else B[sw]["h"]
    ax.annotate("Sweep", (sw, ys), xytext=(-34, -10 if d > 0 else 10), textcoords="offset points", ha="center", fontsize=10.5, color=INK, arrowprops=dict(arrowstyle="-|>", color=INK, lw=1))
    lo, hi = ax.get_ylim(); vmark(ax, ri, f"Earliest recognisable: 15m close {END(B[ri])}\n(back inside the zone, entry here)", hi - (hi - lo) * (0.06 if d > 0 else 0.14))
    x1 = min(k + 1, len(B) - 1)
    hline(ax, m["e"], ri, x1, "Entry", "-", side="left"); hline(ax, m["st"], ri, x1, "Stop", "--"); hline(ax, m["tg"], ri, x1, "Target 2R", ":")
    yk = B[k]["c"] if how.startswith("time") else (m["tg"] if r == 1 else m["st"])
    outcome(ax, k, yk, f"{how}: {m['R']:+.2f}R", m["R"] > 0)
    card(fig, [("What to see", True), ("1 Zone is primary and trend-aligned", False), ("2 Price sweeps the far edge", False), ("3 A 15m candle closes back inside", False),
               ("Entry, stop, target", True), (f"Entry {m['e']:.1f} at the close", False), (f"Stop {m['st']:.1f} (0.15 × ADR {m['adr']:.0f})", False), (f"Target {m['tg']:.1f} (2R)", False),
               ("Outcome", True), (f"{how}, {m['R']:+.2f}R", False), ("Evidence", True), (verdict, False), ("about breakeven in 2024–26;", False), ("−0.17R in 2019–23 (Phase 8)", False)])
    save(fig, code); log[code] = dict(date=D(B[ri]), signal=END(B[ri]), side=side, R=m["R"], exit=how)

setup(0, "E01_setup_success", "success", "Same rule over all 2026 signals:")
setup(1, "E02_setup_failure", "failure", "Same rule over all 2026 signals:")
setup(2, "E03_setup_ambiguous", "ambiguous (time exit)", "Same rule over all 2026 signals:")

# ---------- book patterns (random examples) ----------
NAMES = {"m08": ("Measured move", "M08", "batch7"), "m10": ("Final flag", "M10", "batch8"), "m04": ("Third climax", "M04", "batch8"), "b8": ("Three pushes", "B8", "batch7")}
STATS = {"m08": ["Hit vs chance: −0.04 / −0.02 / +0.01", "(2026 / 2024–25 / 2019–23)", "Not supported"],
         "m10": ["Fail vs chance: +0.03 / −0.02 / +0.03", "Depends on the year", "Not supported"],
         "m04": ["3rd vs 1st climax: −0.01 / +0.06 / +0.01", "Not supported"],
         "b8": ["Reversal vs chance: 0.00 / −0.05 / −0.01", "Not supported (no effect)"]}
BOOK = {"m08": "A strong spike is followed by a move of the same size (the measured move).",
        "m10": "A tight range after a 10+-bar trend is a final flag: its breakout fails back through the range.",
        "m04": "The third consecutive climax bar in a leg brings a bigger correction (back to its open).",
        "b8": "Three pushes / wedge: after the third push the trend breaks back through the last swing."}

def pattern(n, code, k):
    m = META[n]; B = decode(blobs[f"e{n}"], 900, GAPS[f"e{n}"]); ri = m["ri"]; nm, mid, src = NAMES[k]
    r, kk = res(B, ri + 1, m["T"], m["S"]); ok = m["hit"] == 1
    fig, ax = base(B, f"{code[:3]} · {nm}: {'went the book’s way' if ok else 'did not go the book’s way'}", f"{D(B[ri])} · a random 2026 example of the tested definition ({mid})", "15m",
                   f"Book claim: {BOOK[k]}  Test: tests/{src}_*_report.md", levels=(m["T"], m["S"]))
    lo, hi = ax.get_ylim()
    if k == "m08":
        a, b2 = m["sp"]; ax.add_patch(Rectangle((a - 0.5, min(B[a]["o"], B[b2]["c"])), b2 - a + 1, abs(B[b2]["c"] - B[a]["o"]), fc="none", ec=ACC, lw=1.4, ls="-", zorder=4))
        ax.text(a - 0.5, max(B[a]["o"], B[b2]["c"]) if m["d"] < 0 else min(B[a]["o"], B[b2]["c"]), "Spike (3 trend bars, ≥ 3 ATR)", fontsize=10, color=ACC, va="bottom" if m["d"] < 0 else "top", ha="right")
        hline(ax, m["T"], ri, len(B) - 1, "Measured-move target", ":"); hline(ax, m["S"], ri, len(B) - 1, "Spike start", "--")
    if k == "m10":
        ax.add_patch(Rectangle((ri - 4.5, m["rg"][0]), 4, m["rg"][1] - m["rg"][0], fc=(0.49, 0.23, 0.93, 0.10), ec=ACC, lw=1.4, zorder=4))
        ax.text(ri - 4.5, m["rg"][1], "Tight range (4 bars ≤ 1.5 ATR)", fontsize=10, color=ACC, va="bottom", ha="right", bbox=dict(boxstyle="round,pad=0.15", fc="white", ec="none", alpha=0.85))
        hline(ax, m["T"], ri, len(B) - 1, "Far side of the flag (book target)", ":"); hline(ax, m["S"], ri, len(B) - 1, "Equal distance with the breakout", "--")
    if k == "m04":
        c = m["cl"]; y = B[c]["h"] if m["d"] > 0 else B[c]["l"]
        ax.annotate(f"Climax #{m['kk']} of the leg\n(≥ 2 ATR, new 10-bar extreme)", (c, y), xytext=(-40, 30 if m["d"] > 0 else -40), textcoords="offset points", ha="right", fontsize=10, color=ACC, arrowprops=dict(arrowstyle="-|>", color=ACC))
        hline(ax, m["T"], ri, len(B) - 1, "Climax bar open (book target)", ":"); hline(ax, m["S"], ri, len(B) - 1, "Equal distance with the trend", "--")
    if k == "b8":
        pv = m["piv"]; ax.plot([p[0] for p in pv], [p[1] for p in pv], color=ACC, lw=1.4, zorder=5)
        pushes = [p for p in pv if (p[1] > 0)][1::2] if False else None
        ext = [p for j, p in enumerate(pv) if j % 2 == (len(pv) - 1) % 2][-3:]
        for q, p in enumerate(ext): ax.text(p[0], p[1], f" {q+1}", fontsize=13, fontweight="bold", color=ACC, va="bottom" if m["s"] > 0 else "top")
        hline(ax, m["T"], ri, len(B) - 1, "Last swing (book target)", ":"); hline(ax, m["S"], ri, len(B) - 1, "Equal distance with the trend", "--")
    vmark(ax, ri, f"Earliest recognisable: close {END(B[ri])}", hi - (hi - lo) * 0.06)
    if kk is not None:
        outcome(ax, kk, m["T"] if r == 1 else m["S"], "Book target reached first" if r == 1 else "Other side reached first", r == 1)
    st = STATS[k]
    card(fig, [("What the book says", True)] + [(t, False) for t in wrap(BOOK[k], 40)] + [("What happened here", True), ("Book target first" if ok else "Opposite level first", False),
               ("Across all tested cases", True)] + [(t, False) for t in st] + [("Use", True), ("Vocabulary only; not an entry", False), ("reason on gold.", False)])
    save(fig, code); log[code] = dict(date=D(B[ri]), signal=END(B[ri]), book_way=ok)

def wrap(t, w):
    out, line = [], ""
    for word in t.split():
        if len(line) + len(word) + 1 > w: out.append(line); line = word
        else: line = (line + " " + word).strip()
    return out + [line]

pattern(8, "E06_measured_move_success", "m08"); pattern(3, "E07_measured_move_failure", "m08")
pattern(12, "E08_three_pushes_success", "b8"); pattern(7, "E09_three_pushes_failure", "b8")
pattern(9, "E10_final_flag_success", "m10"); pattern(4, "E11_final_flag_failure", "m10")
pattern(10, "E12_third_climax_success", "m04"); pattern(5, "E13_third_climax_failure", "m04")

# ---------- strength checklist ----------
FEAT = ["≥ 4 of 8 trend bars", "≤ 1 opposite trend bar", "small pullbacks (≤ ⅓)", "closes near extremes", "3+ closes in a row", "all closes beyond EMA20", "new extreme in last 2 bars", "beyond the London range", "little overlap"]
def strength(n, code):
    m = META[n]; B = decode(blobs[f"e{n}"], 900, GAPS[f"e{n}"]); a = m["ri"]; b = a + 7; d = m["d"]; ok = m["hit"] == 1
    fig, ax = base(B, f"{code[:3]} · Strength checklist: {'day continued' if ok else 'day reversed'}", f"{D(B[a])} · NY first 2 hours scored {m['score']}/9 ({'bull' if d > 0 else 'bear'})", "15m",
                   "Book claim (ch 19): a high strength score early in the session predicts the rest of the day. Test: tests/batch7_moves_report.md (M12).")
    lo, hi = ax.get_ylim(); ax.add_patch(Rectangle((a - 0.5, lo), 8, hi - lo, fc=(0.49, 0.23, 0.93, 0.06), ec="none", zorder=0))
    vmark(ax, b, f"Scored at the 14:45 bar close ({END(B[b])})", hi - (hi - lo) * 0.06)
    P = B[b]["c"]; hline(ax, P, b, len(B) - 1, "Price at the score", "-")
    outcome(ax, len(B) - 1, B[-1]["c"], f"Day close {B[-1]['c']:.1f}: {'continued' if ok else 'reversed'}", ok)
    card(fig, [("Checklist (✓ = present)", True)] + [(("✓ " if m["F"][i] == "1" else "· ") + FEAT[i], False) for i in range(9)] +
         [("Across 2019–2026", True), ("High vs low score: −0.10 / +0.16 / 0.00", False), ("Swings by year; not supported", False)])
    save(fig, code); log[code] = dict(date=D(B[a]), score=m["score"], continued=ok)
strength(11, "E14_strength_checklist_success"); strength(6, "E15_strength_checklist_failure")

# ---------- context: volatility clock ----------
B = decode(blobs["clock"], 900, GAPS["clock"])
ih = max(range(len(B)), key=lambda i: B[i]["h"]); il = min(range(len(B)), key=lambda i: B[i]["l"])
fig, ax = base(B, "E05 · Context: the volatility clock", f"{D(B[il])} trading day (23:00–22:00 UK): where the day’s high and low formed", "15m",
               "Source: tests/batch4c_timing_report.md (hour map of 630 trading days). Descriptive only: it says when gold moves, not which way.")
outcome(ax, ih, B[ih]["h"], f"Day high {HM(B[ih])}", True); outcome(ax, il, B[il]["l"], f"Day low {HM(B[il])}", False)
card(fig, [("Share of daily extreme-hours", True), ("23:00–02:00 day open / early Asia: ~56%", False), ("13:00–17:00 NY: ~54%", False), ("08:00–12:00 London: ~17%", False),
           ("(a day has two extremes, so", False), ("the blocks add up past 100%)", False), ("How to use it", True), ("Expect the day’s extremes in", False), ("the open and NY blocks;", False),
           ("London’s early extreme is usually", False), ("only the session’s.", False)])
save(fig, "E05_context_volatility_clock"); log["E05_context_volatility_clock"] = dict(high=HM(B[ih]), low=HM(B[il]))

# ---------- context: weekly prior ----------
B = decode(blobs["week"], 3600, GAPS["week"]); pwh, pwl = 3689.9, 3426.8
wk2 = next(i for i, b in enumerate(B) if b["u"].weekday() == 0 and b["u"].hour == 0) - 1  # Sunday 23:00 bar
br = next(i for i in range(wk2, len(B)) if B[i]["h"] > pwh)
fig, ax = base(B, "E04 · Context: the weekly prior", "Previous week closed at 0.86 of its range (top quarter) → expect last week’s high to be taken", "1H",
               "Source: prev_week_high_low_study_2026-12-12.md and pwhl_phase2_report.md. Prior = context and target, not an entry (Phase 8: as a filter it added nothing).", sessions=False, levels=(pwh, pwl))
ax.axvline(wk2 - 0.5, color=INK, lw=1, ls="-", zorder=4); lo, hi = ax.get_ylim()
ax.text(wk2, hi - (hi - lo) * 0.02, "  New week opens (Sun 23:00)", fontsize=10.5, color=INK, va="top")
hline(ax, pwh, 0, len(B) - 1, "PWH", "--"); hline(ax, pwl, 0, len(B) - 1, "PWL", "--"); hline(ax, (pwh + pwl) / 2, 0, len(B) - 1, "Mid", ":", MUTED)
vmark(ax, wk2 - 1, "Earliest recognisable:\nFriday close (prior known)", hi - (hi - lo) * 0.12)
outcome(ax, br, pwh, f"PWH broken {B[br]['u'].strftime('%a %H:%M')}", True)
card(fig, [("The prior", True), ("Top-quarter close → PWH taken", False), ("next week ~88% (26 years)", False), ("Bottom-quarter → PWL ~80–85%", False), ("Usually one side only", False),
           ("About half the breaks on Monday", False), ("How to use it", True), ("A target and context;", False), ("not a reason to buy the open", False)])
save(fig, "E04_context_weekly_prior"); log["E04_context_weekly_prior"] = dict(break_bar=B[br]["u"].strftime("%a %d %b %H:%M"))
json.dump(log, open(f"{OUT}/log.json", "w"), indent=1, default=str); print(json.dumps(log, default=str))
