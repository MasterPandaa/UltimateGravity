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
- `references/playbook.md` — Read when running full runtime bug triage, Vite/Next crash loops, or isolation checks.
- `references/windows-memory-leak.md` — Read when profiling Windows native RAM leaks (`UMDH`/`VMMap`) or V8/Node heaps.
- `references/node-modules-inspector.md` — Read when auditing `node_modules` bloat, duplicate packages, or dependency trees.
- `references/browser-sentinel.md` — Read when building fast headless browser reproducers for frontend runtime crashes.
- `scripts/hitl_loop.py` — Run when executing an iterative human-in-the-loop debug verification loop.
