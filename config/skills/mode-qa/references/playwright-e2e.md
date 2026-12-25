# Playwright CLI — E2E Regression, Tracing & Evidence Capture (mode-qa)

> Consolidated E2E automation, test generation, session storage, tracing, and media capture playbook for QA verification.

## Table of Contents
1. [Core Snapshot-First E2E Playbook](#section-1)
2. [Test Generation & Assertions](#section-2)
3. [Authenticated Sessions & Storage State](#section-3)
4. [Network Interception & Trace Evidence](#section-4)
5. [Screenshots, PDFs & QA Evidence Workflows](#section-5)

---

<a id="section-1"></a>
## 1. Core Snapshot-First E2E Playbook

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

---

<a id="section-2"></a>
## 2. Test Generation & Assertions

# Test Generation, `run-code` & Attribute Inspection

## 1. Generating Maintainable Playwright Tests
Explore interactively with `snapshot` + `@ref` first, verify the state transition succeeds, then translate the exact sequence into semantic Playwright locators (`getByRole`, `getByLabel`, `getByTestId`) rather than brittle DOM paths or fixed sleeps:
```powershell
# Inspect real accessible attributes before writing locators
playwright-cli eval "el => ({ role: el.getAttribute('role'), testid: el.getAttribute('data-testid'), aria: el.getAttribute('aria-label') })" e5
```

## 2. Running Custom Playwright Snippets (`run-code`)
Use `run-code` when multi-step Playwright API logic (custom waits, `expect` assertions, file download verification) is cleaner than chaining individual CLI calls:
```powershell
playwright-cli run-code "async page => { await page.getByRole('button', { name: 'Save' }).click(); await page.getByText('Saved').waitFor(); }"
```

## 3. Verification Rules
- Always verify generated `.spec.ts` files via `npx playwright test <file>` after creation.
- Pair UI tests with unit tests for pure business logic and assert all 4 UI states (`Loading`, `Empty`, `Error`, `Success`).
- **Serial Explore-Compile-Replay (ECR) (`pierridotite/web-agent-testers`)**: Run exploratory persona checks (desktop + mobile viewports) **serially (1 browser at a time on 8GB RAM)**, then compile every passing user path or discovered bug into a deterministic `.spec.ts` file that replays in CI with zero LLM turns.

---

<a id="section-3"></a>
## 3. Authenticated Sessions & Storage State

# Sessions, Auth State & Browser Storage

## 1. Named & Persistent Sessions
Isolate parallel auth roles or workflows using `-s=<session>` (prefer sequential runs on 8GB RAM):
```powershell
playwright-cli -s=admin open "https://app.local/login" --persistent
playwright-cli -s=admin snapshot
playwright-cli -s=admin close
playwright-cli list
playwright-cli close-all
playwright-cli kill-all
```

## 2. Save & Restore Authentication (`state-save` / `state-load`)
Capture cookies + localStorage once after login, then reuse across runs without re-authenticating:
```powershell
playwright-cli state-save .\auth-state.json
playwright-cli open "https://app.local/dashboard"
playwright-cli state-load .\auth-state.json
```

## 3. Cookies & Web Storage Commands
- **Cookies**: `cookie-list [--domain=...]`, `cookie-get <name>`, `cookie-set <name> <val> [--httpOnly] [--secure] [--sameSite=Lax]`, `cookie-delete <name>`, `cookie-clear`.
- **localStorage / sessionStorage**: `localstorage-list`, `localstorage-get <key>`, `localstorage-set <key> <val>`, `localstorage-clear` (same pattern for `sessionstorage-*`).
- **Security Hygiene**: Never commit exported `auth-state.json` or paste session cookie values into documentation or git.

---

<a id="section-4"></a>
## 4. Network Interception & Trace Evidence

# Request Mocking, Network Inspection & Tracing

## 1. Route Interception & Mocking
Mock external APIs or simulate deterministic `4xx`/`5xx`/offline failures before triggering UI actions:
```powershell
playwright-cli route "**/api/orders*" --status=200 --content-type="application/json" --body='{"items":[]}'
playwright-cli route "**/analytics/*" --abort
playwright-cli route-list
playwright-cli unroute "**/api/orders*"
```

## 2. Network & Console Audits
Verify zero `5xx` responses, zero `/favicon.ico` `404` noise, and zero uncaught React/hydration console errors:
```powershell
playwright-cli network
playwright-cli console error
```

## 3. Execution Tracing (`tracing-start` / `tracing-stop`)
Capture DOM snapshots, screenshots, and network waterfalls for flaky-bug post-mortems:
```powershell
playwright-cli tracing-start
playwright-cli goto "https://app.local/checkout"
playwright-cli click e12
playwright-cli tracing-stop
```
Open resulting trace zip via `npx playwright show-trace <trace.zip>`.

---

<a id="section-5"></a>
## 5. Screenshots, PDFs & QA Evidence Workflows

# Video Recording, Screenshots & Common Workflows

## 1. Screenshots & Video Capture
```powershell
playwright-cli screenshot --filename=.\artifacts\desktop-after.png
playwright-cli screenshot --full --filename=.\artifacts\fullpage.png
playwright-cli video-start
# ... execute user journey ...
playwright-cli video-stop --filename=.\artifacts\flow.webm
```
Convert `.webm` to `.mp4` or `.gif` via serial `ffmpeg` recipes (`/motion-design`) when attaching to PRs or inspecting frames.

## 2. Common Verification Workflows
- **Responsive + Zoom Check**: `resize 1440 900` -> `snapshot` / `screenshot`, then `resize 390 844` -> check horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
- **4-State UI Sweep**: Use `route` mocks or test accounts to capture `Loading`, `Empty`, `Error`, and `Success` states plus keyboard `Tab` focus-visible navigation.
- **PR Evidence**: Save screenshots under the conversation artifact directory or temporary scratch (never leave untracked `.png`/`.webm` files inside source directories).
