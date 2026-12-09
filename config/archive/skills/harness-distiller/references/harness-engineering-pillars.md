# Harness Engineering Operational Checklist

> Compact checklist synthesized from `config/agent-principles.md` and local Antigravity harness gates.

## 1. The 5 Production Pillars (Checklist)
- **Instructions Layer**: Keep `GEMINI.md` to non-obvious facts/hard guardrails; keep `SKILL.md <= 60` lines with 1-hop `references/`.
- **State Layer**: Persist multi-step progress on disk (`progress.md`, `task-dag` state) rather than relying on chat history.
- **Verification Layer**: Enforce objective machine proof (`exitCode === 0`, test assertions, `bench-runner.js`) before completion claims; never weaken assertions.
- **Scope Boundaries**: Stay in Solo Mode for 1-3 file edits (`< 100` lines); enforce disjoint branch ownership when delegating.
- **Lifecycle & Handoff**: Rely on pre-edit `file-rewind` snapshots and `agy-exec` for safe recovery.

## 2. Evolution & Autonomy Guardrails
- **Self-Authored Partitioning & Session Provenance Traceability**: Never let automated distillation overwrite human-authored root rules (`GEMINI.md` or active `config/skills/`); stage drafts in ephemeral scratch with `origin_session`, `failure_signature`, and timestamp until human-approved.
- **SkillOpt Delta Rule**: Fix failing instructions via surgical diffs (`<= 50` lines) validated against held-out benchmarks rather than full rewrites.
- **The Two-Level Automated Harness Evolution Framework**: Separate task-level **Harness Evolution Loop** (Worker -> Evaluator -> Evolution candidate) from cross-domain **Meta-Evolution Loop** (`noise-adjusted floor` + `token-ROI invariant` bounding mutation cost).
- **The 7 Canonical Subsystems of Production Harnesses**: Agent Loop, LLM Provider Layer, Tools & Execution Sandbox, Memory & Context Management, Safety & Permissions Controls, Multi-Agent Orchestration, and Extension Surfaces (`SKILL.md` + MCP).
- **The Offline Sleep & Synthetic Rehearsal Paradigm**: Consolidate session memories only after purging ephemeral scratch and running `node C:\Users\Luthfi\.gemini\scripts\bench-runner.js run` (100% pass gate).

## 3. Antigravity Headless CLI & Permissions Quick Reference
- Flags: `agy -p "<prompt>" --output-format json|stream-json --print-timeout 14m`; `AGY_CLI_CMD_OUTPUT_PERCENTAGE` caps large terminal output buffers.
- Modes (`settings.json`): `default`, `accept-edits`, `auto`, `plan`.
- Allow-list entries: `command(<binary>)`, `write_file(<glob>)`, `read_url(<domain>)`, `mcp(<server>/<tool>)`.
