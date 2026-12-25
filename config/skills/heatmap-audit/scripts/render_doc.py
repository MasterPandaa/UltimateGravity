#!/usr/bin/env python3
"""
render_doc.py - render a document to page images and draft AOIs from its text layout.

Accepts: .pdf  (native)   .docx .doc .pptx .odt .rtf  (LibreOffice or Windows Office COM)
         .png .jpg .jpeg .webp (used as-is, no AOI draft)

Usage:
  python render_doc.py cv.pdf --out audit/cv [--pages 1-2] [--dpi 110]

Writes one folder per page: <out>/page-01/{page.png, aois.draft.json}
Draft AOI roles (from font size / weight): title(3) heading(2) body(1) image(1).
Priorities are GUESSES - review them (e.g. a CV's name, contact line and latest
job should usually be 3). Scanned PDFs have no text layer: label AOIs by eye.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

WORD_EXTS = {".docx", ".doc", ".odt", ".rtf"}
PPT_EXTS = {".pptx", ".ppt", ".odp"}
OFFICE = WORD_EXTS | PPT_EXTS
IMAGES = {".png", ".jpg", ".jpeg", ".webp"}


def convert_via_office_com(src: Path, dst_pdf: Path):
    """Convert Word/PowerPoint files to PDF via Windows Office COM (Read-Only, macros disabled)."""
    if sys.platform != "win32":
        return False, "Office COM is only available on Windows"
    ext = src.suffix.lower()
    if ext in WORD_EXTS:
        ps = (
            "$ErrorActionPreference='Stop'; $app=$null; $doc=$null; "
            "try { "
            "$app = New-Object -ComObject Word.Application; "
            "$app.Visible = $false; $app.DisplayAlerts = 0; $app.AutomationSecurity = 3; "
            "$doc = $app.Documents.Open($env:HM_SRC, $false, $true); "
            "$doc.ExportAsFixedFormat($env:HM_DST, 17); "
            "} finally { "
            "if ($doc) { try { $doc.Close($false) } catch {}; [void][Runtime.InteropServices.Marshal]::ReleaseComObject($doc) }; "
            "if ($app) { try { $app.Quit() } catch {}; [void][Runtime.InteropServices.Marshal]::ReleaseComObject($app) }; "
            "}"
        )
    elif ext in PPT_EXTS:
        ps = (
            "$ErrorActionPreference='Stop'; $app=$null; $pres=$null; "
            "try { "
            "$app = New-Object -ComObject PowerPoint.Application; "
            "$app.AutomationSecurity = 3; "
            "$pres = $app.Presentations.Open($env:HM_SRC, -1, 0, 0); "
            "$pres.SaveAs($env:HM_DST, 32); "
            "} finally { "
            "if ($pres) { try { $pres.Close() } catch {}; [void][Runtime.InteropServices.Marshal]::ReleaseComObject($pres) }; "
            "if ($app) { try { $app.Quit() } catch {}; [void][Runtime.InteropServices.Marshal]::ReleaseComObject($app) }; "
            "}"
        )
    else:
        return False, f"Unsupported Office extension: {ext}"

    env = os.environ.copy()
    env["HM_SRC"] = str(src.resolve())
    env["HM_DST"] = str(dst_pdf.resolve())
    try:
        res = subprocess.run(
            ["powershell", "-NoProfile", "-NonInteractive", "-Command", ps],
            env=env, capture_output=True, text=True, timeout=60
        )
        if res.returncode == 0 and dst_pdf.exists():
            return True, ""
        return False, (res.stderr or res.stdout or f"exit {res.returncode}").strip()[:240]
    except Exception as e:
        return False, str(e)[:240]


def parse_pages(spec, n):
    if not spec:
        return list(range(n))
    out = set()
    for part in spec.split(","):
        if "-" in part:
            a, b = part.split("-")
            out.update(range(int(a) - 1, min(int(b), n)))
        else:
            out.add(int(part) - 1)
    return sorted(i for i in out if 0 <= i < n)


def weighted_median(pairs):
    pairs = sorted(pairs)
    total = sum(w for _, w in pairs)
    acc = 0
    for v, w in pairs:
        acc += w
        if acc >= total / 2:
            return v
    return 11.0


def draft_aois(page, zoom):
    d = page.get_text("dict")
    area_page = page.rect.width * page.rect.height
    blocks, sizes = [], []
    for b in d["blocks"]:
        if b["type"] == 0:
            spans = [s for l in b["lines"] for s in l["spans"] if s["text"].strip()]
            if not spans:
                continue
            chars = sum(len(s["text"]) for s in spans)
            text = " ".join(s["text"].strip() for s in spans)
            avg = sum(s["size"] * len(s["text"]) for s in spans) / max(1, chars)
            bold = sum(len(s["text"]) for s in spans if s["flags"] & 16) / max(1, chars) > 0.7
            sizes += [(s["size"], len(s["text"])) for s in spans]
            blocks.append({"kind": "text", "text": text, "avg": avg, "max": max(s["size"] for s in spans),
                           "bold": bold, "bbox": b["bbox"]})
        elif b["type"] == 1:
            x0, y0, x1, y1 = b["bbox"]
            if (x1 - x0) * (y1 - y0) >= 0.02 * area_page:
                blocks.append({"kind": "image", "bbox": b["bbox"]})
    med = weighted_median(sizes) if sizes else 11.0
    texts = [b for b in blocks if b["kind"] == "text" and len(b["text"]) >= 3]
    title = max(texts, key=lambda b: b["max"]) if texts and max(b["max"] for b in texts) >= 1.25 * med else None

    items = []
    for b in blocks:
        x0, y0, x1, y1 = b["bbox"]
        bbox = [int(x0 * zoom), int(y0 * zoom), max(1, int((x1 - x0) * zoom)), max(1, int((y1 - y0) * zoom))]
        if b["kind"] == "image":
            items.append({"role": "image", "priority": 1, "label": "image", "bbox": bbox})
        elif len(b["text"]) < 3:
            continue
        elif b is title:
            items.append({"role": "title", "priority": 3, "label": b["text"][:50], "bbox": bbox})
        elif (b["avg"] >= 1.12 * med or b["bold"]) and len(b["text"]) < 120:
            items.append({"role": "heading", "priority": 2, "label": b["text"][:50], "bbox": bbox})
        else:
            items.append({"role": "body", "priority": 1, "label": b["text"][:50], "bbox": bbox})
    heads = [i for i in items if i["role"] in ("title", "heading", "image")][:20]
    body = sorted([i for i in items if i["role"] == "body"], key=lambda i: -i["bbox"][2] * i["bbox"][3])[:12]
    out = sorted(heads + body, key=lambda i: (i["bbox"][1], i["bbox"][0]))
    counts = {}
    for i in out:
        counts[i["role"]] = counts.get(i["role"], 0) + 1
        i["id"] = f'{i["role"]}-{counts[i["role"]]}'
        i["source"] = "text-layout"
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("file")
    ap.add_argument("--out", required=True)
    ap.add_argument("--pages", default=None, help='e.g. "1-3" or "1,4" (default: all, max 10)')
    ap.add_argument("--dpi", type=int, default=110)
    a = ap.parse_args()

    src = Path(a.file)
    if not src.exists():
        sys.exit(f"File not found: {src}")
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    ext = src.suffix.lower()

    if ext in IMAGES:
        d = out / "page-01"
        d.mkdir(exist_ok=True)
        if ext == ".png":
            shutil.copy(src, d / "page.png")
        else:
            from PIL import Image
            with Image.open(src) as im:
                im.convert("RGB").save(d / "page.png")
        (d / "aois.draft.json").write_text(json.dumps({"source": "none", "aois": []}), encoding="utf-8")
        print(json.dumps({"pages": [str(d / "page.png")], "note": "image input: label AOIs by eye"}, indent=2))
        return

    try:
        import pymupdf as fitz
    except ImportError:
        try:
            import fitz
        except ImportError:
            sys.exit("Missing dep. Run: pip install pymupdf")

    tmp_ctx = None
    try:
        pdf = src
        if ext in OFFICE:
            tmp_ctx = tempfile.TemporaryDirectory()
            tmp = Path(tmp_ctx.name)
            pdf = tmp / (src.stem + ".pdf")
            soffice = shutil.which("soffice") or shutil.which("libreoffice")
            if soffice:
                subprocess.run([soffice, "--headless", "--convert-to", "pdf", "--outdir", str(tmp), str(src)],
                               check=True, capture_output=True, timeout=180)
            else:
                ok, err = convert_via_office_com(src, pdf)
                if not ok:
                    sys.exit(f"Office conversion failed ({err}); export the document to PDF yourself and re-run.")
        elif ext != ".pdf":
            sys.exit(f"Unsupported file type: {ext}")

        written = []
        with fitz.open(str(pdf)) as doc:
            zoom = a.dpi / 72
            idx = parse_pages(a.pages, len(doc))[:10]
            total_pages = len(doc)
            for i in idx:
                page = doc[i]
                d = out / f"page-{i + 1:02d}"
                d.mkdir(exist_ok=True)
                page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False).save(str(d / "page.png"))
                aois = draft_aois(page, zoom)
                (d / "aois.draft.json").write_text(json.dumps(
                    {"source": "text-layout", "note": "Priorities are GUESSES. Review, then save as aois.json.",
                     "aois": aois}, indent=2, ensure_ascii=False), encoding="utf-8")
                written.append({"page": i + 1, "dir": str(d), "aois_drafted": len(aois)})
        print(json.dumps({"total_pages": total_pages, "rendered": written}, indent=2))
    finally:
        if tmp_ctx is not None:
            tmp_ctx.cleanup()


if __name__ == "__main__":
    main()
