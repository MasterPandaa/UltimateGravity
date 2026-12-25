#!/usr/bin/env python3
"""
saliency.py - predict an attention ("pseudo eye-tracking") heatmap for a
screenshot or a rendered document page.

This is a HEURISTIC model (no deep network, no downloads). It blends:
  * spectral-residual saliency   (what is statistically "unusual" in the image)
  * multi-scale centre-surround colour contrast in Lab space
  * face detection (Haar cascade, optional)
  * a viewing prior: top/left bias + fold decay (web) or reading-order bias (doc)

Outputs, written to --out (default: folder of the image):
  attention.npz     probability map P (sums to 1) at working resolution
  meta.json         geometry needed by score.py
  heatmap.png       colour map only, original resolution
  overlay.png       heatmap blended over the image
  overlay_fold.png  same, cropped to the first viewport (web mode, tall pages)
  hotspots.json     strongest attention blobs with bounding boxes

Usage:
  python saliency.py page.png --mode web --fold 900
  python saliency.py page.png --mode doc
"""
import argparse
import json
import sys
from pathlib import Path

import cv2
import numpy as np

WORK_W = 720  # all maths happens at this width; results are mapped back


def read_image_unicode(path):
    img = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if img is not None:
        return img
    try:
        buf = np.fromfile(str(path), dtype=np.uint8)
        return cv2.imdecode(buf, cv2.IMREAD_COLOR) if buf.size else None
    except Exception:
        return None


def write_png_unicode(path, img):
    ok, buf = cv2.imencode(".png", img)
    if not ok:
        raise RuntimeError(f"Failed to encode PNG: {path}")
    buf.tofile(str(path))


def norm01(a):
    a = a.astype(np.float32)
    lo, hi = float(a.min()), float(np.percentile(a, 99.7))
    if hi - lo < 1e-9:
        return np.zeros_like(a)
    return np.clip((a - lo) / (hi - lo), 0, 1)


def spectral_residual(gray):
    h, w = gray.shape
    sw = 256
    sh = max(32, int(round(h * sw / w)))
    small = cv2.resize(gray, (sw, sh), interpolation=cv2.INTER_AREA).astype(np.float32) / 255.0
    f = np.fft.fft2(small)
    log_amp = np.log(np.abs(f) + 1e-8)
    phase = np.angle(f)
    resid = log_amp - cv2.blur(log_amp.astype(np.float32), (3, 3))
    sal = np.abs(np.fft.ifft2(np.exp(resid + 1j * phase))) ** 2
    sal = cv2.GaussianBlur(sal.astype(np.float32), (0, 0), 3)
    return cv2.resize(sal, (w, h), interpolation=cv2.INTER_LINEAR)


def center_surround(bgr):
    lab = cv2.cvtColor(bgr.astype(np.float32) / 255.0, cv2.COLOR_BGR2LAB)
    total = np.zeros(lab.shape[:2], np.float32)
    for c, s in ((3, 12), (6, 24), (12, 48)):
        d = cv2.GaussianBlur(lab, (0, 0), c) - cv2.GaussianBlur(lab, (0, 0), s)
        total += np.sqrt((d ** 2).sum(axis=2))
    return total


def face_map(gray):
    try:
        path = Path(cv2.data.haarcascades) / "haarcascade_frontalface_default.xml"
        if not path.exists():
            return None, 0
        cc = cv2.CascadeClassifier(str(path))
        if cc.empty():
            return None, 0
    except Exception:
        return None, 0
    m = max(24, gray.shape[1] // 30)
    faces = cc.detectMultiScale(cv2.equalizeHist(gray), 1.1, 5, minSize=(m, m))
    if len(faces) == 0:
        return None, 0
    out = np.zeros(gray.shape, np.float32)
    max_dim = 1
    for x, y, w, h in faces:
        max_dim = max(max_dim, w, h)
        cv2.circle(out, (int(x + w / 2), int(y + h / 2)), int(max(w, h) * 0.5), 1.0, -1)
    return cv2.GaussianBlur(out, (0, 0), max_dim * 0.3), len(faces)


def prior_web(h, w, fold):
    y = np.arange(h, dtype=np.float32)[:, None]
    above = 1.0 - 0.25 * (y / fold)
    below = 0.75 * (0.15 + 0.85 * np.exp(-(y - fold) / (0.6 * fold)))
    py = np.where(y <= fold, above, below)
    x = np.arange(w, dtype=np.float32)[None, :]
    gx = np.exp(-((x - 0.45 * w) ** 2) / (2 * (0.45 * w) ** 2))
    px = 0.6 + 0.4 * gx
    return (py * px).astype(np.float32)


def prior_doc(h, w):
    y = np.arange(h, dtype=np.float32)[:, None] / h
    x = np.arange(w, dtype=np.float32)[None, :] / w
    return ((1.0 - 0.5 * y) * (1.0 - 0.3 * x)).astype(np.float32)


def colorize_blend(img, v, alpha, chunk=1500):
    """Blend jet colormap of v (0..1, same HxW as img) over img, in row chunks."""
    out = np.empty_like(img)
    for y0 in range(0, img.shape[0], chunk):
        y1 = min(img.shape[0], y0 + chunk)
        vv = v[y0:y1]
        a = (np.clip((vv - 0.10) / 0.90, 0, 1) ** 0.9 * alpha)[..., None]
        jet = cv2.applyColorMap((vv * 255).astype(np.uint8), cv2.COLORMAP_JET).astype(np.float32)
        out[y0:y1] = (img[y0:y1].astype(np.float32) * (1 - a) + jet * a).astype(np.uint8)
    return out


def find_hotspots(P, scale, top_n):
    thr = np.percentile(P, 90)
    mask = (P >= thr).astype(np.uint8)
    k = max(5, int(P.shape[1] * 0.02)) | 1
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    n, labels, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    peak = max(float(P.max()), 1e-12)
    spots = []
    for i in range(1, n):
        x, y, w, h, area = stats[i]
        if area < 0.001 * P.size:
            continue
        share = float(P[labels == i].sum())
        spots.append({"bbox": [int(x / scale), int(y / scale), int(w / scale), int(h / scale)],
                      "share": round(share, 4),
                      "peak": round(float(P[labels == i].max()) / peak, 3)})
    spots.sort(key=lambda s: -s["share"])
    for r, s in enumerate(spots[:top_n], 1):
        s["rank"] = r
    return spots[:top_n]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("image")
    ap.add_argument("--mode", choices=["web", "doc"], default="web")
    ap.add_argument("--fold", default="auto", help="viewport height in px (web). 'auto' reads capture.json, else 900")
    ap.add_argument("--out", default=None)
    ap.add_argument("--blur", type=float, default=0.03, help="fixation spread as fraction of width")
    ap.add_argument("--alpha", type=float, default=0.65, help="overlay opacity")
    ap.add_argument("--no-faces", action="store_true")
    ap.add_argument("--top", type=int, default=8)
    a = ap.parse_args()

    src = Path(a.image)
    out = Path(a.out) if a.out else src.parent
    out.mkdir(parents=True, exist_ok=True)
    img = read_image_unicode(src)
    if img is None:
        sys.exit(f"Cannot read image: {src}")
    H, W = img.shape[:2]

    scale = WORK_W / W
    work = cv2.resize(img, (WORK_W, max(1, int(round(H * scale)))), interpolation=cv2.INTER_AREA)
    wh, ww = work.shape[:2]
    gray = cv2.cvtColor(work, cv2.COLOR_BGR2GRAY)

    fold_px = None
    if a.mode == "web":
        if a.fold == "auto":
            cj = src.parent / "capture.json"
            fold_px = json.loads(cj.read_text(encoding="utf-8"))["viewport"]["height"] if cj.exists() else 900
        else:
            fold_px = int(a.fold)

    s = 0.40 * norm01(spectral_residual(gray)) + 0.45 * norm01(center_surround(work))
    nfaces = 0
    if not a.no_faces:
        fm, nfaces = face_map(gray)
        if fm is not None:
            s += 0.15 * norm01(fm) * 2.5
    s = cv2.GaussianBlur(s, (0, 0), max(2.0, a.blur * ww))
    s = np.maximum(s, 0) ** 1.4
    prior = prior_web(wh, ww, fold_px * scale) if a.mode == "web" else prior_doc(wh, ww)
    P = s * prior
    P = (P / max(P.sum(), 1e-12)).astype(np.float32)

    np.savez_compressed(out / "attention.npz", p=P)
    meta = {"mode": a.mode, "width": W, "height": H, "work_width": ww, "work_height": wh,
            "scale": scale, "fold_px": fold_px, "faces": nfaces}
    (out / "meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")

    v = cv2.resize(P, (W, H), interpolation=cv2.INTER_LINEAR)
    v = np.clip(v / max(float(np.percentile(v, 99.5)), 1e-12), 0, 1)
    write_png_unicode(out / "heatmap.png", cv2.applyColorMap((v * 255).astype(np.uint8), cv2.COLORMAP_JET))
    overlay = colorize_blend(img, v, a.alpha)
    write_png_unicode(out / "overlay.png", overlay)
    if fold_px and H > fold_px * 1.1:
        write_png_unicode(out / "overlay_fold.png", overlay[:fold_px])

    spots = find_hotspots(P, scale, a.top)
    (out / "hotspots.json").write_text(json.dumps(spots, indent=2), encoding="utf-8")

    fold_share = float(P[: int(fold_px * scale)].sum()) if fold_px else None
    print(json.dumps({"overlay": str(out / "overlay.png"), "size": [W, H], "mode": a.mode,
                      "fold_px": fold_px, "attention_above_fold": None if fold_share is None else round(fold_share, 3),
                      "faces": nfaces, "hotspots": spots[:5]}, indent=2))


if __name__ == "__main__":
    main()
