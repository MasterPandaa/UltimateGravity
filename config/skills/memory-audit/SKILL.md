---
name: memory-audit
description: "[Bug, Crash, Memory & Dependency Audit] 4-step root-cause loop for runtime bugs, Vite/Next crashes, Windows/Node memory leaks (UMDH/VMMap), and node_modules audit (node-modules-inspector). DO NOT USE for general test matrix authoring (use qa-audit) or E2E (use playwright-cli)."
---

# Diagnosing Bugs & Memory Audit (`/memory-audit`)

## 4-Step Scientific Loop
1. **Reproduce & Tighten Loop**: Build a fast, deterministic reproducer (unit test, CLI probe, or `browser-sentinel.md`).
2. **Hypothesize**: Form a falsifiable root-cause hypothesis from logs, stack traces, and recent diffs.
3. **Isolate & Test**: Run targeted experiments; audit `node_modules` bloat/duplicates via `references/node-modules-inspector.md` and RAM/handle leaks via `references/windows-memory-leak.md` + `memory-leak-debugging`.
4. **Fix Root Cause & Verify**: Apply minimal surgical fix and confirm reproducer passes without regressions.

## References (1-Hop)
`references/browser-sentinel.md`, `references/node-modules-inspector.md`, `references/playbook.md`, `references/windows-memory-leak.md`, `scripts/hitl_loop.py`
