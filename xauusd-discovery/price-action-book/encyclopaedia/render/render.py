import json, re, datetime as dt
from zoneinfo import ZoneInfo
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
from matplotlib import font_manager

for f in font_manager.findSystemFonts():
    if "Inter" in f: font_manager.fontManager.addfont(f)
plt.rcParams["font.family"] = "Inter"
UK = ZoneInfo("Europe/London")
A = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
INK = "#212121"; MUTED = "#6b7280"; ACC = "#7c3aed"; GRID = "#eef0f3"
UPF, UPE, DNF = "#ffffff", "#4b5563", "#4b5563"
GREEN = (22/255, 163/255, 74/255); RED = (220/255, 38/255, 38/255)
SESS = [("Asia", 0, 7, "#d1d5db"), ("London", 8, 12, "#d1d5db"), ("NY", 13, 17, "#d1d5db")]

def decode(blob, tf, gaps):
    head, body = blob.split("|")
    m = re.match(r"P([\d.]+)T(\d+)N(\d+)", head); rc = float(m.group(1)); t = int(m.group(2)); n = int(m.group(3))
    g = {i: tt for i, tt in gaps}; bars = []
    for i in range(n):
        q = body[i*8:(i+1)*8]; v = [(A.index(q[k]) * 62 + A.index(q[k+1]) - 1921) / 10 for k in (0, 2, 4, 6)]
        if i in g: t = g[i]
        elif i: t += tf
        o, h, l, c = rc + v[0], rc + v[1], rc + v[2], round(rc * 10 + v[3] * 10) / 10
        bars.append(dict(t=t, o=o, h=h, l=l, c=c, u=dt.datetime.fromtimestamp(t, UK))); rc = c
    return bars

def res(B, i, T, S):
    up = T > S
    for k in range(i, len(B)):
        b = B[k]; hT = b["h"] >= T if up else b["l"] <= T; hS = b["l"] <= S if up else b["h"] >= S
        if hT and hS: return 0.5, k
        if hT: return 1, k
        if hS: return 0, k
    return None, None

def base(B, title, sub, tf_lab, foot, sessions=True, xlab_every=8, figsize=(16, 9), levels=()):
    fig = plt.figure(figsize=figsize, dpi=100); ax = fig.add_axes([0.05, 0.12, 0.64, 0.72])
    ax.set_facecolor("white"); ax.grid(True, color=GRID, lw=0.8); ax.set_axisbelow(True)
    for s in ["top", "right", "left"]: ax.spines[s].set_visible(False)
    ax.spines["bottom"].set_color("#d1d5db"); ax.yaxis.tick_right(); ax.tick_params(colors=MUTED, labelsize=10, length=0)
    lo = min([b["l"] for b in B] + list(levels)); hi = max([b["h"] for b in B] + list(levels)); pad = (hi - lo) * 0.08
    ax.set_ylim(lo - pad, hi + pad); ax.set_xlim(-1, len(B))
    if sessions:
        for nm, h0, h1, col in SESS:
            idx = [i for i, b in enumerate(B) if h0 <= b["u"].hour < h1]
            runs = []
            for i in idx:
                if runs and i == runs[-1][1] + 1 and B[i]["u"].date() == B[runs[-1][1]]["u"].date(): runs[-1][1] = i
                else: runs.append([i, i])
            for a, b2 in runs:
                ax.axvspan(a - 0.5, b2 + 0.5, color=col, alpha=0.28, lw=0, zorder=0)
                ax.text((a + b2) / 2, hi + pad * 0.75, nm, ha="center", va="center", fontsize=9, color=MUTED)
    w = 0.62
    for i, b in enumerate(B):
        up = b["c"] >= b["o"]; ax.plot([i, i], [b["l"], b["h"]], color=UPE, lw=1, zorder=2)
        y0, y1 = sorted([b["o"], b["c"]]); ax.add_patch(Rectangle((i - w/2, y0), w, max(y1 - y0, (hi-lo)*0.0015), facecolor=UPF if up else DNF, edgecolor=UPE, lw=1, zorder=3))
    ticks = [i for i, b in enumerate(B) if b["u"].minute == 0 and b["u"].hour % 2 == 0] if tf_lab == "15m" else [i for i, b in enumerate(B) if b["u"].hour == 0]
    ax.set_xticks(ticks); ax.set_xticklabels([B[i]["u"].strftime("%H:%M" if tf_lab == "15m" else "%a %d %b") for i in ticks])
    fig.text(0.05, 0.93, title, fontsize=22, fontweight="bold", color=INK)
    fig.text(0.05, 0.885, sub + f"   ·   OANDA:XAUUSD {tf_lab}, UK time", fontsize=12.5, color=MUTED)
    fig.text(0.05, 0.04, foot, fontsize=10.5, color=MUTED)
    return fig, ax

def hline(ax, y, x0, x1, lab, style="--", col=INK, side="right", lw=1.4):
    ax.plot([x0, x1], [y, y], ls=style, color=col, lw=lw, zorder=4)
    ax.text(x1 if side == "right" else x0 + 0.6, y, f"{lab} {y:.1f}", va="bottom", ha="right" if side == "right" else "left", fontsize=10, color=col, zorder=6,
            bbox=dict(boxstyle="round,pad=0.15", fc="white", ec="none", alpha=0.85))

def vmark(ax, x, lab, ytop):
    ax.axvline(x + 0.5, color=ACC, ls=(0, (4, 3)), lw=1.6, zorder=5)
    ax.text(x + 0.7, ytop, lab, color=ACC, fontsize=10.5, fontweight="bold", va="top", zorder=6, bbox=dict(boxstyle="round,pad=0.25", fc="white", ec=ACC, lw=0.8))

def outcome(ax, k, y, txt, good):
    ax.scatter([k], [y], s=140, marker="o", facecolor="white", edgecolor=ACC, lw=2, zorder=7)
    right = k > ax.get_xlim()[1] * 0.72
    ax.annotate(txt, (k, y), xytext=(-14 if right else 12, 14 if good else -18), textcoords="offset points", ha="right" if right else "left", fontsize=11, color=INK, fontweight="bold", zorder=7,
                bbox=dict(boxstyle="round,pad=0.3", fc="white", ec="#d1d5db"))

def card(fig, lines):
    y = 0.82
    for i, (t, bold) in enumerate(lines):
        fig.text(0.775, y, t, fontsize=10.5, color=INK if bold else MUTED, fontweight="bold" if bold else "normal", va="top", wrap=True)
        y -= 0.034 if bold else 0.03

def zone(ax, z, side, x0, x1, lab):
    col = GREEN if side > 0 else RED
    ax.add_patch(Rectangle((x0, z[2]), x1 - x0, z[3] - z[2], facecolor=col + (0.22,), edgecolor=col + (0.8,), lw=1.2, zorder=1))
    ax.text(x0 + 0.3, z[3], lab, fontsize=9.5, color=INK, va="bottom", zorder=6, bbox=dict(boxstyle="round,pad=0.15", fc="white", ec="none", alpha=0.8))
