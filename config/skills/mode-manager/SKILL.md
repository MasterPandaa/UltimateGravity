---
name: mode-manager
description: "[Planning & Specs] Create plans, specs and PRDs, break down tasks, build dependency DAGs, divide work among agents, and write the documents needed before building a system. Use ONLY for cross-module work (>= 5 files)."
---

# Mode-Manager — Planning, Specs, Task DAGs & Stakeholder Alignment

## 1. Applicability & Scope Gate
- Activate **ONLY** for cross-module work (`>= 5` files), multi-phase feature planning, dependency DAGs, parallel agent worktrees, SDD specifications, or manager-to-client/user scope & agreement alignment.
- Skip heavy multi-phase planning rituals on localized 1–3 file tasks (stay in Solo Mode with `/antislop-code`).

## 2. Core Manager Protocol
- **Specification-Driven Development (github/spec-kit SDD)**: Establish **Constitution** -> Spec/PRD -> Architecture Plan -> Vertical-Slice Task DAG -> Verification Gates before writing production code.
- **Tripartite Planning & Checkpoints**: Track multi-session state across `task_plan.md`, `findings.md`, and `progress.md`; isolate parallel authors via git worktrees with distinct ports and serialized heavy builds (8GB RAM cap).
- **Stakeholder & Agreement Alignment**: Translate technical tradeoffs for clients/users, prioritize competing backlog items, and document scope or agreement changes cleanly (delegate post-incident reports to `/mode-qa`).

## References (1-Hop)
- `references/spec-driven-development.md` — Read when authoring Constitution, PRD, DESIGN.md, SDD specs, task briefs, or Deterministic Rework Routing Gates for subagents.
- `references/planning-with-files.md` — Read when initializing tripartite `task_plan.md`, `findings.md`, and `progress.md` scratchpads.
- `references/raven-dispatcher.md` — Read when orchestrating parallel subagents, model-tier routing, 4-Part Swarm Brief Contracts, and 8GB RAM serialization locks.
- `references/task-bound-worktrees.md` — Read when isolating parallel edits in ephemeral git worktrees with distinct service ports.
- `references/checkpoint-and-branch-repair.md` — Read when saving/resuming milestone checkpoints, recovering diverged branches, or replaying failed plan steps.
- `references/stakeholder-and-priority.md` — Read when aligning scope/agreement changes, communicating tradeoffs, or triaging competing backlog items by impact vs. urgency.
