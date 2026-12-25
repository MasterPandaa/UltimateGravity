# Playwright CLI — Tier-3 Headless Web Extraction & Scraping (mode-scraper)

> Dedicated scraping copy for `mode-scraper` when Tier-1 (Reverse-API JSON / Jina) and Tier-2 (Scrapling) are blocked by client-side hydration or JS rendering.

## 1. Scraping Escalation Rules
1. Always attempt Reverse-API JSON (`references/reverse-api-scraping.md`) and Scrapling first before spawning Chromium (8GB RAM host guard: single headless browser instance only).
2. Respect site terms and anti-bot boundaries: if gated by CAPTCHA, login wall, or HTTP 403/Turnstile, stop and report the block to the user — never attempt CAPTCHA solving or bypass.
3. Prefer extracting clean JSON from XHR/fetch responses or semantic DOM snapshots over raw full-page HTML dumps, then validate extracted datasets via `scripts/schema_validator.py`.

## 2. Headless CLI Extraction Reference
# Playwright CLI Quick Reference (Windows PowerShell)

> **HTTP-First Escalation**: If public data can be fetched via HTTP/API (`/scraping`), never launch a browser. Use `playwright-cli` only for interactive UI flows, E2E regressions, or rendered visual verification.
> **Windows URL Quoting**: Always double-quote URLs containing `&` in PowerShell (e.g., `"https://example.com/?a=1&b=2"`).

## 1. Core Snapshot-First Lifecycle
Interact via **refs from the snapshot** rather than brittle `sleep` calls:
```powershell
playwright-cli open "https://example.com/"
playwright-cli snapshot                       # prints @e1, @e2... element refs
playwright-cli click e15
playwright-cli fill e5 "user@example.com" --submit
playwright-cli type "search query"
playwright-cli select e9 "option-value"
playwright-cli check e12
playwright-cli press Enter
playwright-cli screenshot --filename=page.png
playwright-cli close
```

## 2. Essential Commands
- **Navigation & Tabs**: `goto <url>`, `go-back`, `go-forward`, `reload`, `tab-list`, `tab-new [url]`, `tab-select <idx>`, `tab-close [idx]`, `resize <w> <h>`.
- **Inspection & Eval**: `snapshot [--depth N] [--filename=out.md]`, `find "Sign in"`, `find --regex "/sign (in|up)/i"`, `eval "document.title"`, `eval "el => el.getAttribute('data-testid')" e5`, `console [error|warning]`, `network`.
- **Interactions**: `dblclick <ref>`, `hover <ref>`, `drag <src> <dst>`, `drop <ref> --path=.\file.png`, `upload .\doc.pdf`, `dialog-accept [text]`, `dialog-dismiss`, `keydown` / `keyup` / `mousemove` / `mousewheel`.
- **Open Flags**: `--browser=chrome|firefox|webkit`, `--headed`, `--persistent`, `--profile=<dir>`, `-s=<session>`.

## 3. Focused Sub-Modules
- Select `sessions-and-storage.md`, `network-and-tracing.md`, `test-generation-and-code.md`, or `media-and-system-audit-matrix.md` directly from `SKILL.md` (1-hop).
