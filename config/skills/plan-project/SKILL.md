---
name: plan-project
description: "[Task DAG, Multi-Agent & Checkpoints] Dependency DAG (blockedBy/consumes), collision-free multi-agent partitioning, and step snapshots/revert. Triggers on: task graph, parallel agents, checkpoint, rollback."
allowed-tools: run_command, read_file
tags: [orchestration, tasks, dag, state-machine, context-packet, workflow]
---

# task-dag

Structured, dependency-aware task orchestration engine with zero-bleed context packets.
Enforces execution order (`blockedBy`), data dependencies (`consumes`), and lifecycle states (`ready`, `in_progress`, `completed`, `blocked`, `failed`).

## Quick CLI Usage

```powershell
# Create tasks with execution edges (blockedBy) and data edges (consumes)
task-dag create --subject "Design DB Schema" --agent "data-engineer"
task-dag create --subject "Implement Backend API" --blockedBy "1" --consumes "1" --agent "fullstack-developer"
task-dag create --subject "Run E2E Regression" --blockedBy "2" --consumes "2" --agent "qa-engineer"

# Inspect DAG status, progress, and next executable task
task-dag list
task-dag next

# Execution lifecycle & context packet generation
task-dag start 1
task-dag complete 1 --result "Postgres auth schema" --files "db/schema.sql"

# Resolve zero-bleed context packet for downstream subagents
task-dag packet 2 [--out "packet-2.md"]

# Export visual Mermaid flowchart with execution and data edges
task-dag graph
```

## Lifecycle States & Storage

| State | Description | Transition Rule |
|---|---|---|
| `pending` / `blocked` | Registered or waiting on upstream | Default; unblocks when all `blockedBy` complete |
| `ready` / `in_progress` | Ready or executing | Started via `task-dag start <id>` |
| `completed` / `failed` | Verified finished or rejected | Finished via `task-dag complete` / `fail` |

Storage: `C:\Users\Luthfi\.gemini\antigravity\tasks\<conversationId>\` (`dag.json`, `tasks/<id>.json`, `packets/<id>.json`).

## Specification-Driven Development (github/spec-kit SDD)
Enforce the 6-phase SDD lifecycle before generating code:
1. **Constitution**: Lock architectural standards, security rules, and non-negotiables.
2. **Specify**: Define *what* and *why* in user scenarios before detailing implementation.
3. **Clarify**: Interactively resolve ambiguous requirements upfront (via `/grill-me`).
4. **Plan**: Derive technical architecture and dependencies from the clarified spec.
5. **Checklist**: Validate completeness and edge cases before touching files.
6. **Tasks & Verify**: Decompose into atomic **vertical-slice ("tracer bullet")** DAG tasks (`task-dag`) that cut end-to-end across schema, API, UI, and tests with explicit `blockedBy` dependencies so each slice is independently verifiable.

References: [`planning-with-files.md`](references/planning-with-files.md) | [`spec-driven-development.md`](references/spec-driven-development.md) | [`context-packet-spec-driven.md`](references/context-packet-spec-driven.md) | [`raven-dispatcher.md`](references/raven-dispatcher.md) | [`step-checkpoint.md`](references/step-checkpoint.md) | [`task-bound-worktrees.md`](references/task-bound-worktrees.md).
