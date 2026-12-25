# Planning with Files: Tripartite Scratchpad Protocol

> **Pattern Origin**: Absorbed from `othmanadi/planning-with-files` (§8 External Proposal Protocol).

This specification establishes disk-persisted state tracking for multi-turn and long-horizon tasks, eliminating context window rot, token exhaustion, and session amnesia.

---

## 1. The Tripartite Scratchpad Structure

During complex or multi-turn execution, state is decoupled into three disk files in `<workspace>/scratch/` or `<appDataDir>\brain\<conversationId>\scratch/`:

```
scratch/
├── task_plan.md      # High-level architecture, roadmap, and blocker graph
├── findings.md       # Raw discovery data, API responses, and schema extracts
└── progress.md       # Living checklist, machine evidence, and exit criteria
```

### A. `task_plan.md` (Execution Topology)
* Defines milestones, DAG phases, and dependency orders (`blockedBy`).
* Tracks the current active focus point and identified constraints.
* Prevents goal drift during prolonged execution.

### B. `findings.md` (Raw Knowledge Buffer)
* Stores verbose command outputs, full stack traces, API payloads, and AST extracts.
* Prevents Turn-0 token inflation by keeping raw high-volume data on disk.
* Subagents ingest only targeted line ranges or synthesized summaries.

### C. `progress.md` (Deterministic State & Completion Gate)
* Maintains granular step checklists (`[x] completed`, `[ ] pending`).
* Records verified machine proof: exit codes, test passes, hashes, and artifact links.
* Serves as the completion arbiter: a task cannot complete without recorded evidence.

---

## 2. Invariants & Operational Benefits

1. **Context Rot Defense**: The model operates in the clean 0–30% context sweet spot by offloading raw reference state to disk files.
2. **Session Crash Recovery**: When an agent session restarts, compacts, or crashes, reading the tripartite files instantly restores execution context without amnesia.
3. **Subagent Handoff**: Parent agents pass file paths (`scratch/task_plan.md`) in context packets rather than dumping conversational transcripts into downstream turns.
