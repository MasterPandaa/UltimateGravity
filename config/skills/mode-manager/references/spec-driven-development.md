# Specification-Driven Development (SDD) & Context Packets

## Table of Contents
1. Specification-Driven Development (SDD) Protocol
2. Context Packet Architecture & Spec-Driven Development

## Specification-Driven Development (SDD) Protocol

> **Pattern Origin**: Absorbed from GitHub's official `github/spec-kit` architecture (§8 External Proposal Protocol).
> 
> SDD enforces that human intent and detailed specifications act as the single source of truth for AI coding agents, replacing speculative "vibe-coding" with verifiable milestones.

---

### 1. The 6-Phase SDD Lifecycle

```
[Phase 1: Constitution] ──> [Phase 2: Specify] ──> [Phase 3: Clarify] ──> [Phase 4: Plan] ──> [Phase 5: Checklist] ──> [Phase 6: Tasks & Verify]
```

#### Phase 1: Constitution (`/constitution`)
* **Objective**: Lock non-negotiable architectural standards, coding invariants, security policies, and tech stack versions.
* **Invariant**: The constitution governs all downstream plans; tasks that violate constitution rules are rejected before code execution.
* **Output**: Hard boundaries recorded in `task_plan.md` or repository rules (`GEMINI.md`).

#### Phase 2: Specify (`/specify`)
* **Objective**: Define *what* needs to be built and *why* from a product and user perspective.
* **Invariant**: Avoid premature implementation details (e.g. database schema specifics or library choices). Focus on user scenarios, inputs, outputs, and acceptance criteria.
* **Output**: Feature specification section in `task_plan.md`.

#### Phase 3: Clarify (`/clarify` / `/grill-me`)
* **Objective**: Actively identify and eliminate ambiguities, missing edge cases, and hidden assumptions before engineering begins.
* **Mechanism**: Use the `ask_question` tool or structured interactive discovery to resolve design tradeoffs upfront.
* **Output**: Clarified requirements and recorded decision log.

#### Phase 4: Plan (`/plan`)
* **Objective**: Translate the clarified specification into a technical architecture blueprint.
* **Components**: Data models, API contracts, component hierarchies, and third-party dependencies.
* **Output**: Technical design document and dependency mapping.

#### Phase 5: Checklist (`/checklist`)
* **Objective**: Pre-implementation quality gate.
* **Validation Criteria**:
  1. Are all user scenarios covered by planned technical components?
  2. Are boundary conditions and error states explicitly handled?
  3. Does the plan adhere to the project constitution?
  4. Are security, auth, and performance SLAs accounted for?

#### Phase 6: Tasks & Verify (`task-dag`)
* **Objective**: Break the validated plan into atomic, sequential work units managed by `task-dag`.
* **Execution**:
  - Enforce execution order (`blockedBy`) and data dependencies (`consumes`).
  - Provide zero-bleed context packets to subagents.
  - Require machine-verified proof (test passes, diffs, exit codes) before marking any task `completed`.

---

### 2. Pre-Spec Decision-Ticket Shaping (Wayfinder Pattern)

> **Pattern Origin**: Absorbed from Matt Pocock's `/wayfinder` shaping workflow (`aihero.dev`).

- **Trigger**: Multi-session greenfield or high-ambiguity initiatives where the destination is clear but the route spans multiple unknown architectural or product decisions.
- **Decisions Over Code**: Map unresolved unknowns into a **Decision-Ticket Graph** (in `task_plan.md` or the issue tracker). Every ticket asks one concrete question and resolves to a **recorded decision**, never an implementation slice or production code. Resolve tickets via `/grill-me`, read-only research, domain modeling, or throwaway spikes.
- **Handoff Gate**: Stop shaping once zero blocking open decisions remain, then hand off directly into Phase 2 (`Specify`) -> Phase 4 (`Plan`) -> Phase 6 (`task-dag`).

---

## Context Packet Architecture & Spec-Driven Development

> Grounded in the architectural absorption of `gsd-build/context-packet` and `gsd-build/get-shit-done` into Google Antigravity.

---

### Table of Contents
- [1. Context Packet Architecture (Zero Context Bleed)](#1-context-packet-architecture-zero-context-bleed)
- [2. Spec-Driven Lifecycle & Context Budget Discipline](#2-spec-driven-lifecycle-context-budget-discipline)
- [3. Quad-Role Subagent Injection SOP](#3-quad-role-subagent-injection-sop)
- [3. Deterministic Rework Routing Gate (Absorbed from `Tencent/LoopForge`)](#3-deterministic-rework-routing-gate-absorbed-from-tencentloopforge)
- [4. MaxIM Dual-Gate Context Packet Invariant (Absorbed from `arXiv:2611.12825`)](#4-maxim-dual-gate-context-packet-invariant-absorbed-from-arxiv261112825)
- [5. Temporal Fact Invalidation & Ephemeral State Boundaries (Absorbed from `melandlabs/opencontext`)](#5-temporal-fact-invalidation-ephemeral-state-boundaries-absorbed-from-melandlabsopencontext)

### 1. Context Packet Architecture (Zero Context Bleed)

A critical failure mode in multi-agent orchestration is **Context Bleed**—when downstream subagents inherit verbose transcripts, trial-and-error shell outputs, and debugging traces from upstream agents. This inflates token costs, saturates attention, and triggers context rot.

#### Dual-Edge Topology: Execution vs Data Edges
Antigravity decomposes agent DAG edges into two orthogonal concepts:
1. **Execution Order Edge (`blockedBy` / `depends_on`)**: Defines temporal precedence. Task $B$ cannot enter `ready` state until Task $A$ is `completed`.
2. **Data Edge (`consumes`)**: Defines information flow. Task $B$ declares that it requires the *Context Packet* of Task $A$. Downstream Task $B$ receives only the verified deliverables and file paths, never Task $A$'s raw execution history.

```mermaid
flowchart LR
    subgraph Upstream ["Upstream Specialist (e.g. Data Engineer)"]
        T1["Task 1: Design Schema"] --> P1["Generate Packet<br/>(schema.sql, migration logs)"]
    end

    subgraph DataEdge ["Context Packet Resolver (Zero Bleed)"]
        P1 -. "consumes: ['1']" .-> CP["Compiled Context Packet"]
    end

    subgraph Downstream ["Downstream Specialist (e.g. Fullstack Developer)"]
        CP --> T2["Task 2: Implement API<br/>(Clean turn-0 context)"]
    end

    style DataEdge fill:#1e293b,stroke:#38bdf8,stroke-width:2px,color:#fff
```

#### Context Packet File Structure
Packets are stored on disk under `C:\Users\Luthfi\.gemini\antigravity\tasks\<conversationId>\packets\<id>.json`:
```json
{
  "taskId": "1",
  "subject": "Design DB Schema",
  "assignedAgent": "data-engineer",
  "completedAt": "2026-11-11T06:24:14.974Z",
  "result": "Postgres tables created with composite indexes",
  "files": [
    "db/schema.sql",
    "db/migrations/001_init.sql"
  ]
}
```

---

### 2. Spec-Driven Lifecycle & Context Budget Discipline

Absorbed from `get-shit-done` (GSD v1), Antigravity enforces strict context budgeting during multi-turn projects:

#### A. The 5-Step Lifecycle Loop
1. **Discuss**: Define scope, boundaries, non-goals, and architectural decisions before writing code.
2. **Plan**: Decompose the milestone into atomic, dependency-mapped DAG tasks (`task-dag create`).
3. **Execute**: Dispatch isolated subagents in waves. Each subagent operates on a compiled context packet in the **0–30% context sweet spot**.
4. **Verify**: Apply the *Iron Law of Verification* (`Tool-First Verification (`/mode-qa`)`). Prohibit assumed fixes.
5. **Ship**: Consolidate diffs, run regression gates, and record state transitions.

#### B. Context Budget Rule (0–30% Sweet Spot)
- Never allow an agent turn to accumulate >50% context before executing critical mutations.
- When an upstream task finishes, summarize its deliverables into a packet, terminate or reset the subagent, and start downstream work fresh.

---

### 3. Quad-Role Subagent Injection SOP

When orchestrating across Antigravity roles (`fullstack-developer`, `qa-engineer`, `data-engineer`, `security-engineer`):

1. **Register DAG with Data Edges**:
   ```bash
   task-dag create --subject "DB Schema" --agent "data-engineer"
   task-dag create --subject "API Endpoints" --blockedBy "1" --consumes "1" --agent "fullstack-developer"
   ```
2. **Produce Packet on Completion**:
   ```bash
   task-dag complete 1 --result "Schema defined with Zod contracts" --files "src/types/schema.ts"
   ```
3. **Inject Resolved Packet into Subagent Step 1**:
   ```bash
   task-dag packet 2 --out "temp/packet-2.md"
   # Subagent Step 1 receives temp/packet-2.md with zero upstream clutter
   ```


---

### 3. Deterministic Rework Routing Gate (Absorbed from `Tencent/LoopForge`)

Prevents catastrophic pipeline resets when downstream verification fails:

1. **State Preservation of Clean Upstream Nodes**:
   - If downstream Task 3 (e.g., E2E Testing or Security Audit) fails, Task 1 (Database Migration) and other upstream nodes with verified exit codes remain `completed`. Do not invalidate clean upstream artifacts.
2. **Targeted Rework Packet Routing**:
   - The failed node transitions to `failed` and generates a structured **Rework Ticket Packet**:
     - `failedTaskId`: ID of the failing node.
     - `targetWorkerNode`: The exact authoring task that introduced the defect (e.g., Task 2: Backend API).
     - `failingAssertions`: Exact stack trace, exit code, or failing test assertion.
     - `reproduceCommand`: Verified CLI command to reproduce the failure locally.
   - The rework ticket is routed directly back to the target worker without restarting intermediate stages.
3. **Bounded Iteration Ceiling ($\le 3$ Cycles)**:
   - Automated rework routing is hard-capped at 3 cycles. If the node fails 3 consecutive iterations, the DAG halts and escalates to human-in-the-loop review.

---

### 4. MaxIM Dual-Gate Context Packet Invariant (Absorbed from `arXiv:2611.12825`)

Enforces information-theoretic capacity constraints ($|S_t| \le C$) on compiled Context Packets across subagent handoffs:

1. **Forward Gate (Predictive Sufficiency)**:
   - Packets must strictly contain tokens with positive predictive utility for the consumer:
     - Exact schema contracts, types, and exported symbols.
     - Target file paths and verified CLI verification commands.
     - Unfulfilled acceptance criteria and downstream obligations.
   - Narrative chatter, intermediate thinking, and discarded trial implementations must be purged.
2. **Backward Gate (Recursive Consistency)**:
   - Zero-hallucination grounding: Every assertion in a packet must be 100% entailed by verified disk artifacts and tool exit codes (`exitCode === 0`).
   - Speculative completions or unverified promises are strictly prohibited.

---

### 5. Temporal Fact Invalidation & Ephemeral State Boundaries (Absorbed from `melandlabs/opencontext`)

In multi-turn DAG execution and long refactoring sessions, environmental assertions (e.g. port allocations, missing files, dependency installations) are **temporally bounded facts**:

#### A. The Bounded Validity Window
Every factual assertion in a task blackboard or context packet carries an implicit validity window:
$$F = (f_{\text{content}}, [t_{\text{valid}}, t_{\text{expire}}))$$
- **Rule**: When downstream task $T_{k}$ mutates the system state (e.g. runs an npm install, alters a schema, or kills a running process), any upstream assertion $F_{i}$ depending on that prior state is immediately marked **EXPIRED** ($t_{\text{expire}} \le \text{turn}_k$).
- Downstream subagents must never treat expired facts as active ground truth.

#### B. Anti-Stale-Context Assertion Gate
1. **Never Assume Cached State Across Step Boundaries**:
   - Before executing code that depends on environment availability (e.g., database connection, available port, process status), query the live environment fresh rather than trusting turn-0 context.
2. **Ephemeral Context Invalidation on DAG Rework**:
   - When a task fails and triggers rework routing, all transient debugging facts generated during that failing iteration are purged from memory, retaining only the immutable failure signature and repro command.
