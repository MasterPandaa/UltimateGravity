---
name: playwright-cli
description: "[Playwright Headless Browser Automation] Command-line browser automation, end-to-end regression suites, authenticated session runs, and screenshot capture. DO NOT USE for manual live DOM/network inspection (use chrome-devtools) or test case heuristic planning (use qa-audit)."
allowed-tools: Bash(playwright-cli:*) Bash(npx playwright:*) Bash(npx --no-install playwright:*)
---

# Browser Automation with playwright-cli

## Core Workflow
- **Session Lifecycle**: `playwright-cli open <url>` -> `snapshot` -> interact via `@ref` -> `close`.
- **Windows URLs**: Always double-quote URLs containing `&` (e.g. `"https://example.com?a=1&b=2"`).
- **Efficiency**: Prefer `snapshot` over full screenshots; use `--depth` or element refs on large DOMs.
- **Full Command Reference**: Read `references/playbook.md` for all CLI flags, emulation, storage, network, and WebMCP commands.

## References (1-Hop)
`references/common-workflows.md`, `references/element-attributes.md`, `references/playbook.md`, `references/playwright-tests.md`, `references/pr-attachments.md`, `references/request-mocking.md`, `references/running-code.md`, `references/session-management.md`, `references/storage-state.md`, `references/test-generation.md`, `references/tracing.md`, `references/video-recording.md`
