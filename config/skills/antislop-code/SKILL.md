---
name: antislop-code
description: "[Code, Review, Refactor & Build] Write, review/audit, debug and refactor code; scripts, terminal/CLI, apps, tools, browser extensions, games, databases/SQL, CI/CD; secure-coding review of your own app code; minimal diffs, anti-over-engineering, code standards. DO NOT USE for Windows/repo/installer/external audits (use mode-security) or UI design (use antislop-ui)."
---

# Antislop-Code — Coding, Review, Refactor, Build & Debugging

> Invariant: Surgical minimal diffs over speculative bloat. Zero dead code, zero fake stubs, zero unverified claims.

## 1. Core Coding, Review & Refactor Discipline
- **CS Rigor Over Vague Prompting (arXiv:2603.14133)**: Direct every mutation via explicit schema contracts, boundary conditions, transaction boundaries, and deterministic error states.
- **Minimum Necessary Code & Scope Lock**: Zero unrequested abstractions, zero "what" comments (explain *why* only), zero `// TODO` stubs. Clean up unused imports/symbols; strip AI watermarks via `/antislop-writing`.
- **Contract-Safe Terseness**: Minimize ephemeral narration and diffs without ever compressing contract names, error strings, or required edge cases (*smallest diff never means smallest behavior*).
- **Single-Pass Read/Edit & Verify-Once Stop-on-Green**: Batch independent searches/reads, never re-read ranges already in context, consolidate edits per file, run the narrowest test then one full check, and stop on green without speculative refactors.
- **Never-Cut Security Boundaries**: Never trim trust-boundary validation, auth/ownership checks, parameterized queries, path-traversal guards, bounds/length checks, or resource limits while minimizing diffs.
- **Anti-Band-Aid Hard Gate**: Refactor rotten root seams cleanly; **Codebase Overrides Instructions (arXiv:2610.30571)** when active code/tests conflict with stale docs.
- **Python Stdlib-Shadowing Guard**: Never name scripts `numbers.py`, `math.py`, `statistics.py`, `random.py`, or `types.py`.
- **Read-Only Review & App Secure-Coding Mode**: When reviewing PRs/diffs or auditing your own app's code security, inspect along Standards + Spec without mutating feature code. Route Windows/external/repo/installer/leak audits to `/mode-security`.
- **Visual Craft Co-Load Gate & 4 UI States & Live Browser Gate**: For user-facing UI styling, co-load `use antislop-ui`; implement all 4 UI states (Loading, Empty, Error, Success) and verify in a real browser.
- **Build Domains**: Fullstack apps, scripts/CLI/terminal, browser extensions, games, databases/SQL, CI/CD, and runtime bug/crash/`node_modules` diagnosis. Cap verification at 1–2 targeted rounds.

## References (1-Hop)
- `references/fullstack-playbook.md` — Read when starting fullstack feature work or layered app architecture.
- `references/typescript-pro.md` — Read when designing strict TypeScript generics, schemas, or type-level contracts.
- `references/backend.md` — Read when building REST/GraphQL/gRPC APIs, idempotency, auth, SQL optimization, or `EXPLAIN ANALYZE` composite indexing.
- `references/api-contract-design.md` — Read when specifying or auditing pre-implementation REST/GraphQL/gRPC API contracts and atomic idempotency.
- `references/codebase-design.md` — Read when investigating cross-module architecture before editing, designing deep modules, or simplifying shallow abstractions.
- `references/windows-powershell.md` — Read when writing Windows PowerShell 5.1 scripts, quoting native CLIs, or enforcing No-BOM UTF-8 / ZIP hygiene.
- `references/frontend.md` — Read when wiring React/Next/Vite state, SSR hydration, 4 UI states, TanStack Query/SWR caching, or capturing live dev-server errors via `browser-sentinel.js` (co-load `/antislop-ui`).
- `references/mobile-expo.md` — Read when building React Native / Expo mobile apps and safe-area flows.
- `references/game-dev-standards.md` — Read when building, reviewing, or auditing mobile/desktop/web games (deltaTime, input, pooling, saves, anti-cheat).
- `references/code-review-playbook.md` — Read when reviewing PRs, commits, or branch diffs (Standards + Spec, read-only).
- `references/debugging-playbook.md` — Read when diagnosing runtime bugs, Vite/Next crashes, or flaky failures (4-step loop).
- `references/node-modules-inspector.md` — Read when auditing bloated, duplicate, or risky `node_modules` dependencies.
- `references/codebase-untangling.md` — Read when breaking circular imports or splitting god modules.
- `references/autonomous-execution-guardrails.md` — Read when guarding high-risk refactors against scope drift or running overnight `/goal` ratchet loops.
- `references/agentic-systems.md` — Read when building AI agent workflows, tool loops, or MCP integrations.
- `references/rag-architecture.md` — Read when designing retrieval, chunking, or hybrid search pipelines.
