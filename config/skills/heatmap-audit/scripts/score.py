#!/usr/bin/env python3
"""
score.py - turn an attention map + labelled Areas Of Interest (AOIs) into scores.

Usage:
  python score.py <dir> --aois <dir>/aois.json [--profile web|doc]

<dir> must contain the files written by saliency.py (attention.npz, meta.json,
overlay.png, hotspots.json). Writes scores.json and annotated.png (and
annotated_fold.png for tall web pages) into <dir>.

AOI file format (bbox = [x, y, w, h] in pixels of the original image):
  {"aois": [{"id": "hero-cta", "label": "Start Free", "role": "cta",
             "priority": 3, "bbox": [120, 540, 220, 56]}, ...]}
priority: 3 critical, 2 important, 1 supporting, 0 should NOT attract attention.
See references/rubric.md for every formula.
"""
import argparse
import json
import sys
from pathlib import Path

import numpy as np

WEIGHTS = {
    "web": {"cta_visibility": 0.25, "critical_prominence": 0.15, "hierarchy": 0.20,
            "focus": 0.10, "above_fold": 0.15, "distraction": 0.15},
    "doc": {"critical_prominence": 0.30, "hierarchy": 0.35, "focus": 0.15, "distraction": 0.20},
}


def rankdata(a):
    a = np.asarray(a, float)
    order = a.argsort(kind="mergesort")
    r = np.empty(len(a))
    r[order] = np.arange(len(a))
    for v in np.unique(a):
        m = a == v
        r[m] = r[m].mean()
    return r


def spearman(x, y):
    rx, ry = rankdata(x), rankdata(y)
    if rx.std() < 1e-9 or ry.std() < 1e-9:
        return None
    return float(np.corrcoef(rx, ry)[0, 1])


def clamp01(x):
    return float(min(1.0, max(0.0, x)))


def to_work(b, scale, ww, wh):
    x, y, w, h = b
    x0, y0 = int(np.floor(x * scale)), int(np.floor(y * scale))
    x1, y1 = int(np.ceil((x + w) * scale)), int(np.ceil((y + h) * scale))
    x0, x1 = max(0, min(ww - 1, x0)), max(1, min(ww, x1))
    y0, y1 = max(0, min(wh - 1, y0)), max(1, min(wh, y1))
    if x1 <= x0:
        x1 = x0 + 1
    if y1 <= y0:
        y1 = y0 + 1
    return x0, y0, x1, y1


def band(score):
    return "good" if score >= 80 else "fair" if score >= 60 else "poor"


def load_font(size):
    from PIL import ImageFont
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/Library/Fonts/Arial.ttf",
              "/System/Library/Fonts/Supplemental/Arial.ttf", "C:/Windows/Fonts/arial.ttf"):
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            pass
    try:
        return ImageFont.load_default(size=size)
    except TypeError:
        return ImageFont.load_default()


def annotate(d, rows, fold_px):
    from PIL import Image, ImageDraw
    base = Image.open(d / "overlay.png").convert("RGB")
    dr = ImageDraw.Draw(base, "RGBA")
    fs = max(12, base.width // 90)
    font = load_font(fs)
    style = {3: ((255, 255, 255), 4), 2: ((255, 255, 255), 2), 1: ((210, 210, 210), 1), 0: ((0, 0, 0), 3)}
    shown = sorted(rows, key=lambda r: (-r["priority"], -r["share"]))[:24]
    for r in shown:
        x, y, w, h = r["bbox"]
        col, wd = style.get(r["priority"], ((200, 200, 200), 1))
        dr.rectangle([x - 1, y - 1, x + w + 1, y + h + 1], outline=(0, 0, 0, 255), width=wd + 2)
        dr.rectangle([x, y, x + w, y + h], outline=col + (255,), width=wd)
        tag = f'{r["label"][:28]} | {r["share"] * 100:.1f}% | P{r["percentile"]:.0f}'
        tw = dr.textlength(tag, font=font)
        ty = y - fs - 6 if y > fs + 8 else y + h + 2
        tx = max(0, min(x, base.width - tw - 10))
        dr.rectangle([tx, ty, tx + tw + 8, ty + fs + 5], fill=(0, 0, 0, 215))
        dr.text((tx + 4, ty + 2), tag, fill=(255, 255, 255, 255), font=font)
    base.save(d / "annotated.png")
    if fold_px and base.height > fold_px * 1.1:
        base.crop((0, 0, base.width, fold_px)).save(d / "annotated_fold.png")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("dir")
    ap.add_argument("--aois", required=True)
    ap.add_argument("--profile", choices=["web", "doc"], default=None)
    a = ap.parse_args()

    d = Path(a.dir)
    meta = json.loads((d / "meta.json").read_text(encoding="utf-8"))
    with np.load(d / "attention.npz") as npz:
        P = npz["p"]
    profile = a.profile or meta["mode"]
    scale, ww, wh = meta["scale"], meta["work_width"], meta["work_height"]
    fold_px = meta.get("fold_px")
    aois = json.loads(Path(a.aois).read_text(encoding="utf-8"))["aois"]
    if not aois:
        sys.exit("aois.json has no AOIs")

    # Percentile reference population: whole page for web; for documents only the
    # content area (bounding box of all AOIs) so blank margins don't inflate scores.
    if profile == "doc":
        xs = [to_work(i["bbox"], scale, ww, wh) for i in aois]
        rx0, ry0 = min(b[0] for b in xs), min(b[1] for b in xs)
        rx1, ry1 = max(b[2] for b in xs), max(b[3] for b in xs)
        ref = P[ry0:ry1, rx0:rx1]
    else:
        ref = P
    flat_sorted = np.sort(ref.ravel())
    total_px = max(1, ref.size)
    rows = []
    for it in aois:
        x0, y0, x1, y1 = to_work(it["bbox"], scale, ww, wh)
        region = P[y0:y1, x0:x1]
        share = float(region.sum())
        mean_d = share / max(1, region.size)
        pct = float(np.searchsorted(flat_sorted, mean_d, side="left") / total_px * 100)
        area_frac = max(region.size / total_px, 1e-12)
        rows.append({"id": it.get("id", ""), "label": it.get("label", it.get("id", "")),
                     "role": it.get("role", "other"), "priority": int(it.get("priority", 1)),
                     "bbox": [int(v) for v in it["bbox"]], "share": round(share, 4),
                     "lift": round(share / area_frac, 2), "percentile": round(pct, 1),
                     "below_fold": bool(fold_px and it["bbox"][1] >= fold_px)})

    scores, flags = {}, []

    # 1. CTA visibility (best primary CTA)
    ctas = [r for r in rows if r["role"] == "cta" and r["priority"] == 3]
    if profile == "web" and ctas:
        best = max(ctas, key=lambda r: r["percentile"])
        scores["cta_visibility"] = best["percentile"]
        if best["percentile"] < 60:
            flags.append({"code": "cta_cold", "aoi": best["id"], "percentile": best["percentile"]})

    # 2. critical prominence (mean percentile of priority-3 AOIs)
    crit = [r for r in rows if r["priority"] == 3]
    if crit:
        scores["critical_prominence"] = float(np.mean([r["percentile"] for r in crit]))
        for r in crit:
            if r["percentile"] < 50:
                flags.append({"code": "critical_cold", "aoi": r["id"], "percentile": r["percentile"]})

    # 3. hierarchy (Spearman priority vs percentile)
    if len(rows) >= 4 and len({r["priority"] for r in rows}) >= 2:
        rho = spearman([r["priority"] for r in rows], [r["percentile"] for r in rows])
        if rho is not None:
            scores["hierarchy"] = (rho + 1) * 50
            inv = []
            for hi in rows:
                for lo in rows:
                    if hi["priority"] > lo["priority"] and lo["percentile"] - hi["percentile"] > 20:
                        inv.append({"code": "hierarchy_inversion", "should_win": hi["id"], "but_loses_to": lo["id"],
                                    "gap": round(lo["percentile"] - hi["percentile"], 1)})
            flags += sorted(inv, key=lambda f: -f["gap"])[:5]

    # 4. focus (share of attention in hottest 10% of pixels, first viewport for web)
    region = P[: int(fold_px * scale)] if (profile == "web" and fold_px) else P
    flat = np.sort(region.ravel())[::-1]
    top10 = float(flat[: max(1, len(flat) // 10)].sum() / max(flat.sum(), 1e-12))
    scores["focus"] = clamp01((top10 - 0.15) / 0.40) * 100
    focus_detail = round(top10, 3)

    # 5. above the fold (web): critical AOIs that start inside the first viewport
    fold_share = None
    if profile == "web" and fold_px:
        fold_share = float(P[: int(fold_px * scale)].sum())
        if crit:
            vis = [r for r in crit if not r["below_fold"]]
            scores["above_fold"] = len(vis) / len(crit) * 100
            for r in crit:
                if r["below_fold"]:
                    flags.append({"code": "critical_below_fold", "aoi": r["id"]})

    # 6. distraction: attention captured by priority-0 AOIs
    dis = [r for r in rows if r["priority"] == 0]
    dis_share = sum(r["share"] for r in dis)
    if dis:
        scores["distraction"] = (1 - clamp01(dis_share / 0.20)) * 100
        for r in dis:
            if r["percentile"] > 70:
                flags.append({"code": "distractor_hot", "aoi": r["id"], "percentile": r["percentile"],
                              "share": r["share"]})

    # unlabeled hotspots (informational, not scored)
    spots = json.loads((d / "hotspots.json").read_text(encoding="utf-8")) if (d / "hotspots.json").exists() else []
    cover = np.zeros((wh, ww), bool)
    for it in aois:  # any labelled AOI (even priority 0) counts as "accounted for"
        x0, y0, x1, y1 = to_work(it["bbox"], scale, ww, wh)
        cover[y0:y1, x0:x1] = True
    unlabeled = []
    for s in spots:
        x0, y0, x1, y1 = to_work(s["bbox"], scale, ww, wh)
        if cover[y0:y1, x0:x1].mean() < 0.30:
            unlabeled.append(s)
            flags.append({"code": "unlabeled_hotspot", "bbox": s["bbox"], "share": s["share"], "rank": s["rank"]})

    w = {k: v for k, v in WEIGHTS[profile].items() if k in scores}
    overall = sum(scores[k] * v for k, v in w.items()) / sum(w.values()) if w else None

    result = {
        "profile": profile,
        "overall": None if overall is None else round(overall, 1),
        "band": None if overall is None else band(overall),
        "scores": {k: {"value": round(v, 1), "band": band(v), "weight": WEIGHTS[profile][k]} for k, v in scores.items()},
        "details": {"focus_top10_share": focus_detail,
                    "attention_above_fold": None if fold_share is None else round(fold_share, 3),
                    "distractor_share": round(dis_share, 3),
                    "unlabeled_hotspot_share": round(sum(s["share"] for s in unlabeled), 3)},
        "aois": sorted(rows, key=lambda r: -r["share"]),
        "flags": flags,
    }
    (d / "scores.json").write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
    try:
        annotate(d, rows, fold_px if profile == "web" else None)
    except Exception as e:  # annotation is a nicety, never fatal
        print(f"[warn] annotated image skipped: {e}", file=sys.stderr)

    print(f"Overall: {result['overall']} ({result['band']})  profile={profile}")
    for k, v in result["scores"].items():
        print(f"  {k:<20} {v['value']:>5}  {v['band']}")
    print(f"  flags: {len(flags)}  ->  {d / 'scores.json'}")


if __name__ == "__main__":
    main()
