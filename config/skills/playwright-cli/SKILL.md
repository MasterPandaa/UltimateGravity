---
name: playwright-cli
description: "[Playwright Headless Browser Automation] Command-line browser automation, end-to-end regression suites, authenticated session runs, and screenshot capture. DO NOT USE for manual live DOM/network inspection (use chrome-devtools) or test case heuristic planning (use qa-audit)."
---

# Browser Automation with playwright-cli

## Core Workflow
- **Session Lifecycle**: `playwright-cli open <url>` -> `snapshot` -> interact via `@ref` -> `close`.
- **Windows URLs**: Always double-quote URLs containing `&` (e.g. `"https://example.com?a=1&b=2"`).
- **Efficiency**: Prefer `snapshot` over full screenshots; use `--depth` or element refs on large DOMs.
- **Full Command Reference**: Read `references/playbook.md` for all CLI flags, emulation, storage, network, and WebMCP commands.

## References (1-Hop)
- `references/playbook.md` — Read when needing core `playwright-cli` open, snapshot, `@ref`, or assertion commands.
- `references/sessions-and-storage.md` — Read when reusing cookies, auth profiles, or localStorage across runs.
- `references/network-and-tracing.md` — Read when mocking routes, capturing HAR/network logs, or Playwright traces.
- `references/test-generation-and-code.md` — Read when generating TypeScript regression specs or CI test runners.
- `references/media-and-workflows.md` — Read when recording screenshots, PDFs, videos, or device-emulated flows.
