# Specification-Driven Development (SDD) Protocol

> **Pattern Origin**: Absorbed from GitHub's official `github/spec-kit` architecture (§8 External Proposal Protocol).
> 
> SDD enforces that human intent and detailed specifications act as the single source of truth for AI coding agents, replacing speculative "vibe-coding" with verifiable milestones.

---

## 1. The 6-Phase SDD Lifecycle

```
[Phase 1: Constitution] ──> [Phase 2: Specify] ──> [Phase 3: Clarify] ──> [Phase 4: Plan] ──> [Phase 5: Checklist] ──> [Phase 6: Tasks & Verify]
```

### Phase 1: Constitution (`/constitution`)
* **Objective**: Lock non-negotiable architectural standards, coding invariants, security policies, and tech stack versions.
* **Invariant**: The constitution governs all downstream plans; tasks that violate constitution rules are rejected before code execution.
* **Output**: Hard boundaries recorded in `task_plan.md` or repository rules (`GEMINI.md`).

### Phase 2: Specify (`/specify`)
* **Objective**: Define *what* needs to be built and *why* from a product and user perspective.
* **Invariant**: Avoid premature implementation details (e.g. database schema specifics or library choices). Focus on user scenarios, inputs, outputs, and acceptance criteria.
* **Output**: Feature specification section in `task_plan.md`.

### Phase 3: Clarify (`/clarify` / `/grill-me`)
* **Objective**: Actively identify and eliminate ambiguities, missing edge cases, and hidden assumptions before engineering begins.
* **Mechanism**: Use the `ask_question` tool or structured interactive discovery to resolve design tradeoffs upfront.
* **Output**: Clarified requirements and recorded decision log.

### Phase 4: Plan (`/plan`)
* **Objective**: Translate the clarified specification into a technical architecture blueprint.
* **Components**: Data models, API contracts, component hierarchies, and third-party dependencies.
* **Output**: Technical design document and dependency mapping.

### Phase 5: Checklist (`/checklist`)
* **Objective**: Pre-implementation quality gate.
* **Validation Criteria**:
  1. Are all user scenarios covered by planned technical components?
  2. Are boundary conditions and error states explicitly handled?
  3. Does the plan adhere to the project constitution?
  4. Are security, auth, and performance SLAs accounted for?

### Phase 6: Tasks & Verify (`task-dag`)
* **Objective**: Break the validated plan into atomic, sequential work units managed by `task-dag`.
* **Execution**:
  - Enforce execution order (`blockedBy`) and data dependencies (`consumes`).
  - Provide zero-bleed context packets to subagents.
  - Require machine-verified proof (test passes, diffs, exit codes) before marking any task `completed`.
