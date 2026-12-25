#!/usr/bin/env python3
"""
capture.py - screenshot a URL (or local .html) and draft the AOIs from the DOM.

Usage:
  python capture.py https://example.com --out audit/desktop
  python capture.py https://example.com --out audit/mobile --mobile

Writes to --out:
  page.png            full-page screenshot at device scale 1 (pixel coords == CSS px)
  fold.png            first viewport only, as a visitor sees it
  capture.json        url, viewport, image size
  aois.draft.json     auto-detected elements (headline, CTAs, nav, forms, images,
                      prices, popups ...) with GUESSED priorities - review them!
Needs: pip install playwright pillow (uses installed Chromium or system Edge/Chrome)
"""
import argparse
import json
import os
import sys
from pathlib import Path

JS_EXTRACT = r"""
() => {
  const SX = window.scrollX, SY = window.scrollY, vw = innerWidth, vh = innerHeight;
  const seen = new Set(), items = [];
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 6 || r.height < 6) return false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) return false;
    }
    return true;
  };
  const box = (el) => { const r = el.getBoundingClientRect();
    return [Math.round(r.left + SX), Math.round(r.top + SY), Math.round(r.width), Math.round(r.height)]; };
  const text = (el) => (el.innerText || el.value || el.alt || el.getAttribute('aria-label') || el.title || '')
    .trim().replace(/\s+/g, ' ').slice(0, 60);
  const filled = (el) => { const m = getComputedStyle(el).backgroundColor.match(/rgba?\(([^)]+)\)/);
    if (!m) return false; const p = m[1].split(',').map(parseFloat); const a = p.length > 3 ? p[3] : 1;
    return a > 0.3 && !(p[0] > 245 && p[1] > 245 && p[2] > 245); };
  const push = (el, role, priority, extra) => {
    if (seen.has(el) || !visible(el)) return false;
    seen.add(el);
    items.push(Object.assign({role, priority, label: text(el) || el.tagName.toLowerCase(), tag: el.tagName.toLowerCase(),
      bbox: box(el), inHeader: !!el.closest('header, nav, [role=banner]')}, extra || {}));
    return true;
  };
  const all = (sel) => Array.from(document.querySelectorAll(sel));

  all('h1').slice(0, 2).forEach(e => push(e, 'headline', 3));
  all('h2').slice(0, 5).forEach(e => push(e, 'heading', 1));
  let n = 0;
  all('button, a[role=button], input[type=submit], input[type=button], a[class*=btn], a[class*=button], a[class*=cta], [class*=cta] a')
    .forEach(e => { if (n < 12 && text(e).length >= 2 && !e.closest('[type=search]') && push(e, 'cta', 2, {filled: filled(e)})) n++; });
  const nav = document.querySelector('nav, [role=navigation]'); if (nav) push(nav, 'nav', 1);
  const logo = document.querySelector('header img, a[class*=logo], img[class*=logo], [class*=logo] img'); if (logo) push(logo, 'logo', 1);
  all('form').slice(0, 3).forEach(e => { if (e.querySelectorAll('input:not([type=hidden]):not([type=submit]), textarea, select').length >= 2) push(e, 'form', 2); });
  all('img, video').filter(e => visible(e) && !e.closest('header, nav')).map(e => [e, e.getBoundingClientRect()])
    .filter(([e, r]) => r.width * r.height >= 0.06 * vw * vh).sort((a, b) => b[1].width * b[1].height - a[1].width * a[1].height)
    .slice(0, 5).forEach(([e]) => push(e, 'image', 1));
  all('[class*=price], [class*=harga], [itemprop=price]').filter(e => /\d/.test(e.innerText || '') && (e.innerText || '').length < 40)
    .slice(0, 6).forEach(e => push(e, 'price', 2));
  all('p').filter(e => (e.innerText || '').length > 100).slice(0, 4).forEach(e => push(e, 'body', 1));
  all('[class*=testimon], [class*=review], [class*=rating]').slice(0, 2).forEach(e => push(e, 'social_proof', 1));
  const ft = document.querySelector('footer'); if (ft) push(ft, 'footer', 1);
  all('[role=dialog], [aria-modal=true], [class*=cookie], [id*=cookie], [class*=consent], [id*=consent], [class*=popup], [class*=modal]')
    .forEach(e => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
      if ((cs.position === 'fixed' || cs.position === 'sticky') && r.width * r.height >= 0.03 * vw * vh) push(e, 'distractor', 0); });
  return {items, doc: {w: Math.max(document.documentElement.scrollWidth, vw), h: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)}};
}
"""

MOBILE_UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 "
             "(KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")


def iou(a, b):
    ax, ay, aw, ah = a
    bx, by, bw, bh = b
    ix = max(0, min(ax + aw, bx + bw) - max(ax, bx))
    iy = max(0, min(ay + ah, by + bh) - max(ay, by))
    inter = ix * iy
    return inter / max(1, aw * ah + bw * bh - inter)


def find_cached_chromium():
    """Find any existing ms-playwright Chromium binary so mismatched revisions don't require redownload."""
    roots = []
    if os.environ.get("PLAYWRIGHT_BROWSERS_PATH"):
        roots.append(Path(os.environ["PLAYWRIGHT_BROWSERS_PATH"]))
    if os.environ.get("LOCALAPPDATA"):
        roots.append(Path(os.environ["LOCALAPPDATA"]) / "ms-playwright")
    roots.append(Path.home() / ".cache" / "ms-playwright")
    patterns = (
        "chromium-*/chrome-win64/chrome.exe",
        "chromium-*/chrome-win/chrome.exe",
        "chromium-*/chrome-linux/chrome",
        "chromium-*/chrome-mac*/Chromium.app/Contents/MacOS/Chromium",
    )
    candidates = []
    for root in roots:
        if not root.exists():
            continue
        for pat in patterns:
            candidates.extend(p for p in root.glob(pat) if p.is_file())
    candidates.sort(key=lambda p: p.as_posix(), reverse=True)
    return str(candidates[0]) if candidates else None


def launch_browser(pw):
    errors = []
    try:
        return pw.chromium.launch()
    except Exception as e:
        errors.append(f"default: {str(e)[:120]}")
    cached = find_cached_chromium()
    if cached:
        try:
            return pw.chromium.launch(executable_path=cached)
        except Exception as e:
            errors.append(f"cached({cached}): {str(e)[:120]}")
    for ch in ("msedge", "chrome"):
        try:
            return pw.chromium.launch(channel=ch)
        except Exception as e:
            errors.append(f"{ch}: {str(e)[:120]}")
    sys.exit("Cannot launch Chromium/Edge (" + "; ".join(errors) + "). Run: playwright install chromium")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("url")
    ap.add_argument("--out", required=True)
    ap.add_argument("--width", type=int, default=1440)
    ap.add_argument("--height", type=int, default=900)
    ap.add_argument("--mobile", action="store_true", help="390x844 touch viewport")
    ap.add_argument("--max-height", type=int, default=12000, help="cap screenshot height in px")
    ap.add_argument("--wait", type=int, default=1500, help="extra ms to wait after load")
    a = ap.parse_args()

    if a.width <= 0 or a.height <= 0 or a.max_height <= 0:
        sys.exit("width, height, and max-height must be positive integers")

    try:
        from playwright.sync_api import sync_playwright
        from PIL import Image
    except ImportError:
        sys.exit("Missing deps. Run: pip install playwright pillow && playwright install chromium")

    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    url = a.url
    if "://" not in url:
        p = Path(url).resolve()
        url = p.as_uri() if p.exists() else "https://" + url
    vw, vh = (390, 844) if a.mobile else (a.width, a.height)

    with sync_playwright() as pw:
        browser = launch_browser(pw)
        try:
            ctx = browser.new_context(viewport={"width": vw, "height": vh}, device_scale_factor=1,
                                      is_mobile=a.mobile, has_touch=a.mobile,
                                      user_agent=MOBILE_UA if a.mobile else None)
            page = ctx.new_page()
            page.goto(url, wait_until="load", timeout=45000)
            try:
                page.wait_for_load_state("networkidle", timeout=8000)
            except Exception:
                pass
            page.wait_for_timeout(a.wait)
            page.evaluate("""async () => { await new Promise(res => { let y = 0; const step = Math.max(400, innerHeight * 0.8);
                const t = setInterval(() => { window.scrollBy(0, step); y += step;
                  if (y >= document.documentElement.scrollHeight || y > 20000) { clearInterval(t); res(); } }, 150); });
                window.scrollTo(0, 0); }""")
            page.wait_for_timeout(600)

            page.screenshot(path=str(out / "fold.png"))
            data = page.evaluate(JS_EXTRACT)
            doc_w, doc_h = data["doc"]["w"], data["doc"]["h"]
            shot_h = min(doc_h, a.max_height)
            page.screenshot(path=str(out / "page.png"), full_page=True,
                            clip={"x": 0, "y": 0, "width": min(doc_w, vw), "height": shot_h})
            title = page.title()
        finally:
            browser.close()

    with Image.open(out / "page.png") as im:
        W, H = im.size
    (out / "capture.json").write_text(json.dumps(
        {"url": a.url, "title": title, "viewport": {"width": vw, "height": vh}, "image": {"width": W, "height": H},
         "truncated": doc_h > a.max_height, "mobile": a.mobile}, indent=2, ensure_ascii=False), encoding="utf-8")

    items = [i for i in data["items"] if i["bbox"][1] < H]
    for i in items:
        x, y, w, h = i["bbox"]
        x, y = max(0, x), max(0, y)
        i["bbox"] = [x, y, max(1, min(w, W - x)), max(1, min(h, H - y))]

    # primary CTA: largest filled CTA in the first viewport, preferably outside header/nav
    ctas = [i for i in items if i["role"] == "cta"]
    cands = [c for c in ctas if c["bbox"][1] < vh and c.get("filled") and not c["inHeader"]] \
        or [c for c in ctas if c["bbox"][1] < vh and not c["inHeader"]]
    if cands:
        max(cands, key=lambda c: c["bbox"][2] * c["bbox"][3])["priority"] = 3
    for c in ctas:
        if c["priority"] != 3:
            c["role"] = "secondary_cta"
            c["priority"] = 1 if c["inHeader"] else 2

    kept = []
    for i in sorted(items, key=lambda i: (-i["priority"], i["bbox"][1])):
        if any(k["role"] == i["role"] and iou(k["bbox"], i["bbox"]) > 0.7 for k in kept):
            continue
        kept.append(i)
    counts = {}
    for i in sorted(kept, key=lambda i: (i["bbox"][1], i["bbox"][0])):
        counts[i["role"]] = counts.get(i["role"], 0) + 1
        i["id"] = f'{i["role"]}-{counts[i["role"]]}'
        i.pop("filled", None)
        i.pop("inHeader", None)
        i["source"] = "dom"
    kept.sort(key=lambda i: (i["bbox"][1], i["bbox"][0]))
    (out / "aois.draft.json").write_text(json.dumps({"source": "dom", "url": a.url,
        "note": "Priorities are GUESSES. Review against the page goal, then save as aois.json.",
        "aois": kept}, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({"page": str(out / "page.png"), "size": [W, H], "viewport": [vw, vh],
                      "truncated": doc_h > a.max_height, "aois_drafted": len(kept),
                      "roles": counts}, indent=2))


if __name__ == "__main__":
    main()
