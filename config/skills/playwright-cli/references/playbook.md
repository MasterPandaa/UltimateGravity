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
- Select `sessions-and-storage.md`, `network-and-tracing.md`, `test-generation-and-code.md`, or `media-and-workflows.md` directly from `SKILL.md` (1-hop).
