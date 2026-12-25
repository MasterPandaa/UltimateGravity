# Step Checkpoints, Counterfactual Replay & Branch Repair

## Table of Contents
1. Step Checkpoint & Time-Travel Revert Engine
2. Counterfactual Replay & Branch Repair Heuristics

## Step Checkpoint & Time-Travel Revert Engine

This skill provides native time-travel checkpointing for Antigravity, allowing agents and developers to capture atomic workspace states before major changes, preview diffs, and safely revert to any earlier step.

### When to Use
- Before performing complex multi-file refactoring, large migrations, or risky operations.
- When an agent wants to record an explicit milestone in a multi-turn task.
- When a user asks to "revert to step X", "undo the last changes", or "show what changed since step Y".

### Commands & Usage

All actions are executed via the archived standalone script (when git-level checkpoints beyond automatic `file-history` are needed):
`node C:\Users\Luthfi\.gemini\config\archive\scripts\step-checkpoint.js <command> [args]`

#### 1. Create a Checkpoint
Captures the current state of modified files and git diffs:
```powershell
node C:\Users\Luthfi\.gemini\config\archive\scripts\step-checkpoint.js create "Before adding auth middleware"
```

#### 2. List Checkpoints
View all recorded checkpoints in the current workspace:
```powershell
node C:\Users\Luthfi\.gemini\config\archive\scripts\step-checkpoint.js list
```

#### 3. Diff Against a Checkpoint
Inspect what has changed between the current state and a specific checkpoint:
```powershell
node C:\Users\Luthfi\.gemini\config\archive\scripts\step-checkpoint.js diff <checkpointId>
```

#### 4. Revert to a Checkpoint
Restores workspace files to the specified checkpoint. A safety pre-revert checkpoint is taken automatically before rolling back, ensuring zero data loss:
```powershell
node C:\Users\Luthfi\.gemini\config\archive\scripts\step-checkpoint.js revert <checkpointId>
```

### Performance & Memory Invariant
- **Transient**: Runs in < 150ms per command.
- **RAM Footprint**: ~0 MB idle, < 25 MB during execution.
- **Safety**: Never performs destructive deletions without creating an automated backup first.

---

### GitHub-Native Stateless Factory Loop (Addy Osmani Pattern)

> **Pattern Origin**: `addyosmani/factory` — repeatable software delivery loop using native GitHub state without running a custom orchestrator daemon.

- **Human Charter (`docs/factory/CHARTER.md`)**: Human-owned intent, allowed scope, and risk budget governing every automated loop.
- **GitHub Issue Queue (`factory:*` labels)**: Route issues across `ready-to-spec` (needs human/spec decisions), `ready-to-implement` (bounded and approved), and `needs-info` (blocked/unclear).
- **Stateless Handoff (`factory-handoff:v1`)**: Record stage state, verified command outputs, and open blockers in structured issue comments so short, restartable fresh sessions continue without relying on conversation history.
- **Quality & Release Authority**: Enforce repo test gates (`gates.sh` / CI) plus an independent verifier; final PR review and merge authority remain strictly human.

---

## Counterfactual Replay & Branch Repair Heuristics

> **Pattern Origin**: Absorbed from `shepherd-agents/shepherd` (§8 External Proposal Protocol).

This reference details the counterfactual branching and trajectory repair protocols used when an agent or multi-step execution encounters unexpected failures, avoiding compounded context degradation and cascading regressions.

---

### 1. The Compounding Error Failure Mode

In multi-step autonomous execution, a fatal anti-pattern is **Error Compounding**:
1. Step $k$ fails due to an incorrect assumption or failing assertion.
2. The agent attempts a hasty patch on top of the corrupted workspace at Step $k+1$.
3. The patch creates unintended side-effects, breaking adjacent modules.
4. The agent spends subsequent turns fighting cascading errors, saturating context tokens and corrupting git history.

---

### 2. The Counterfactual Replay Protocol

Instead of forward-patching on corrupted state, execute a **Counterfactual Branch Repair**:

```mermaid
flowchart TD
    S0["Step 0: Initial State"] --> Sk1["Step k-1: Verified Checkpoint"]
    Sk1 --> SkFail["Step k: Fails (Corrupted State)"]
    SkFail -. "Halt & Anti-Compounding Gate" .-> Revert["Revert to Checkpoint k-1"]
    Revert --> SkPrime["Step k': Counterfactual Execution<br/>(Invert Failing Assumption)"]
    SkPrime --> Verify["Differential Verification Gate"]
    Verify --> Sk1Next["Step k+1: Clean Progression"]

    style SkFail fill:#ef4444,stroke:#b91c1c,color:#fff
    style Revert fill:#eab308,stroke:#ca8a04,color:#000
    style SkPrime fill:#22c55e,stroke:#15803d,color:#fff
```

#### The 4-Step Replay Loop

1. **Halt & Capture Trace**:
   - Immediately stop execution when a command exits non-zero (`exitCode !== 0`) or an assertion fails.
   - Do NOT run speculative blind edits on the broken workspace.

2. **Revert Workspace to State $k-1$**:
   - Restore the last verified checkpoint:
     ```powershell
     node C:\Users\Luthfi\.gemini\config\archive\scripts\step-checkpoint.js revert <checkpoint_k-1>
     ```
   - Verifies that git status and working tree return to clean green baseline.

3. **Invert the Tacit Counterfactual Assumption**:
   - Formulate the counterfactual hypothesis: *"If we had assumed $X'$ instead of $X$ at step $k$, would the contract hold?"*
   - Examples:
     - Assumption $X$: Route uses dynamic param `[id]`. Counterfactual $X'$: Route requires query string `?id=`.
     - Assumption $X$: Port `3000` is free. Counterfactual $X'$: Port is occupied, bind explicitly to alternate port.
     - Assumption $X$: Database schema enforces CASCADE. Counterfactual $X'$: Foreign key requires SET NULL.

4. **Re-Execute from Clean $k-1$ State**:
   - Apply the surgical mutation grounded in $X'$.
   - Run verification commands fresh.
   - On green pass, commit a new clean checkpoint ($k'$). The failed trajectory diff is discarded without context pollution.
