---
name: plan-project
description: "[Multi-Module Architecture & Task DAG] Use ONLY for cross-module work (>= 5 files) needing dependency DAGs, worktree isolation, or SDD specs. Triggers on: plan project, task graph, parallel agents, checkpoint."
---

# Plan Project (`/plan-project`)

> **Applicability & Scope Gate (Anti-Analysis-Paralysis)**: Use the 6-phase SDD lifecycle, `task-dag`, and tripartite scratchpad (`task_plan.md`, `findings.md`, `progress.md`) **ONLY** for multi-module work (`>= 5` files, cross-service architecture, or parallel subagents). For smaller, well-scoped tasks (`1-4` files), inspect via tools and implement directly without multi-phase planning rituals.

## Quick `task-dag` CLI Usage
```powershell
task-dag create --subject "Design DB Schema" --agent "data-engineer"
task-dag create --subject "Implement Backend API" --blockedBy "1" --consumes "1" --agent "fullstack-developer"
task-dag create --subject "Run E2E Regression" --blockedBy "2" --consumes "2" --agent "qa-engineer"
task-dag list
task-dag next
task-dag start 1
task-dag complete 1 --result "Postgres auth schema" --files "db/schema.sql"
task-dag packet 2 [--out "packet-2.md"]
```
Storage: `C:\Users\Luthfi\.gemini\antigravity\tasks\<conversationId>\` (`dag.json`, `tasks/<id>.json`, `packets/<id>.json`).

## Specification-Driven Development (github/spec-kit SDD, `>= 5` Files Only)
1. **Constitution**: Lock non-negotiable architectural and security constraints.
2. **Specify**: Define user scenarios and acceptance tests before coding.
3. **Clarify**: Resolve genuine ambiguities upfront via `/grill-me` (ask concisely; never stall on trivial defaults).
4. **Plan**: Derive module boundaries and `blockedBy` dependencies.
5. **Checklist**: Validate edge cases before multi-file edits.
6. **Tasks & Verify**: Decompose into atomic vertical-slice ("tracer bullet") DAG tasks (`task-dag`) so each slice is independently verifiable.

## References (1-Hop)
- `references/planning-with-files.md` — Read when initializing tripartite scratchpads (`task_plan.md`, `findings.md`, `progress.md`).
- `references/spec-driven-development.md` — Read when running the 6-phase Spec-Kit lifecycle (`>= 5` files).
- `references/context-packet-spec-driven.md` — Read when partitioning bounded context packets for subagents.
- `references/raven-dispatcher.md` — Read when routing multi-role subagent tasks via the dispatcher.
- `references/step-checkpoint.md` — Read when capturing or restoring atomic milestone checkpoints.
- `references/counterfactual-replay-and-branch-repair.md` — Read when replaying failed checkpoints or repairing diverged branches.
- `references/task-bound-worktrees.md` — Read when isolating parallel edits inside dedicated Git worktrees.
