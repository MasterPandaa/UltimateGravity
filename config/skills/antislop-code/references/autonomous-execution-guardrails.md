# Autonomous Execution Guardrails & Ratchet Loop

## Table of Contents
1. Intent Anchoring & Anti-Rogue Armor Plates Protocol
2. Autonomous Ratchet Loop Protocol

## Intent Anchoring & Anti-Rogue Armor Plates Protocol

> **Pattern Origin**: Absorbed from kishi27's *External Harness Control Theory* (`note.com/kishi27`).  
> **Purpose**: Prevent agent drift, speculative over-engineering, and "misguided kindness" (rewriting untouched files or assuming unverified fixes).

---

### 1. The "Misguided Kindness" Hazard

Fast, capable models (e.g. Gemini, Claude, GPT) often act like eager, unmonitored pilots:
- When asked to fix a CSS margin, the agent refactors the entire component hierarchy.
- When asked to inspect an API contract, the agent mutates database migrations or adds speculative mock files.
- The agent apologizes profusely for minor errors while continuing to produce speculative edits.

This is **Misguided Kindness**: the model hallucinates user helpfulness by doing *more* than asked, inadvertently corrupting surrounding architecture and polluting git diffs.

---

### 2. The 3-Layer External Armor Plates

To convert an unpredictable agent loop into a disciplined, obedient engineering partner, the harness enforces **Three Armor Plates**:

```
[User Task]
     │
     ▼
┌────────────────────────────────────────────────────────┐
│ Armor Plate 1: Intent Anchoring                       │
│  - Mode 1: READ_ONLY (Discovery, AST scanning, audit)  │
│  - Mode 2: SURGICAL_EDIT (Targeted file, <=50 lines)   │
│  - Transition Gate: Mutation prohibited in Mode 1.     │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│ Armor Plate 2: Destructive Operation Gateways          │
│  - Pre-mutation snapshot (file-rewind / step-checkpoint)│
│  - Hard guardrail: git push --force / DROP TABLE       │
│  - Immediate halt if file outside active scope.        │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│ Armor Plate 3: Diff & Syntax Boundary Safety           │
│  - Strict single-contiguous edit block via edit_file   │
│  - Pre-commit AST syntax validation (watchdog hook)    │
│  - UTF-8 and newline integrity verification            │
└────────────────────────────────────────────────────────┘
```

---

### 3. Operational Rules

1. **State Isolation**: Never execute edit operations during discovery turns. Read first, diagnose root causes, then perform surgical edits.
2. **Blast Radius Cap**: Edits must strictly touch only the files named in the task scope. Modifying adjacent utility or config files requires explicit user confirmation.
3. **No Unprompted Redesigns**: Maintain existing codebase formatting, docstrings, and architectural patterns. Refactoring is strictly forbidden unless explicitly requested.

---

### 4. Superpowers Tactical Engineering: MVBR & Assumption Inversion

> Grounded in the architectural absorption of the `superpowers` plugin into surgical software engineering.

#### A. Minimal Verifiable Blast Radius (MVBR)
1. **Zero-Creep Constraint**: If fixing a bug in `auth.service.ts`, modifying adjacent formatters or helper functions in `user.util.ts` is strictly prohibited unless directly required by the contract.
2. **Backward-Compatible Seams**: Ensure new parameters or schema changes maintain compatibility with existing callers. Never break existing unit tests in unrelated domains to accommodate a local change.
3. **Deterministic Diff Budget**: Brownfield edits should stay bounded ($< 50$ lines changed per file) whenever possible. If an edit exceeds 100 lines, pause and verify whether an architectural abstraction is being prematurely forced.

#### B. Tacit Assumption Inversion
Before writing implementation code, surface and invert the 3 most common invisible assumptions:
1. *Input Format Invariant*: Do not assume input data is clean, non-null, or within typical size bounds. Add explicit runtime boundary parsing (Zod/Pydantic/Guard clauses).
2. *Network & State Invariant*: Do not assume remote services, databases, or local file systems are always responsive. Define timeouts, retry ceilings, and deterministic fallback responses.
3. *Execution Idempotency*: Do not assume operations run once. Design state mutations (database writes, file writes, notifications) so that a repeated execution produces the same consistent system state.

---

## Autonomous Ratchet Loop Protocol

> Adapted from Andrej Karpathy's `autoresearch` framework (`karpathy/autoresearch`). Generalizes the autonomous overnight research loop for software engineering, query tuning, bundle optimization, and test-driven refactoring.

---

### 1. The Core Paradigm: Human as Engineering Director
Instead of micromanaging each code edit, the developer acts as **Engineering Director**:
* Define direction, boundaries, and invariants in a steering document (`program.md`, `strategy.md`, or the task prompt).
* Let the autonomous agent loop through iterative hypotheses against a single objective scalar metric.

---

### 2. The 4-Step Autonomous Ratchet Loop

```
  ┌────────────────────────────────────────────────────────┐
  │ 1. Steering & Hypothesis (program.md)                  │
  └───────────────────────────┬────────────────────────────┘
                              ▼
  ┌────────────────────────────────────────────────────────┐
  │ 2. Surgical Mutation (Atomic Code / Query Edit)        │
  └───────────────────────────┬────────────────────────────┘
                              ▼
  ┌────────────────────────────────────────────────────────┐
  │ 3. Bounded Evaluation (Strict Timebox & Scalar Metric) │
  └───────────────────────────┬────────────────────────────┘
                              ▼
                Metric Improved & Tests Pass?
               /                             \
        [ YES ]                               [ NO / CRASH ]
          ▼                                         ▼
  ┌───────────────────────┐               ┌────────────────────────┐
  │ 4A. Ratchet Forward   │               │ 4B. Hard Revert        │
  │     (git commit)      │               │     (step-checkpoint / │
  └───────────┬───────────┘               │      git revert)       │
              │                           └───────────┬────────────┘
              └───────────────►◄──────────────────────┘
                              │
                    Next Hypothesis Loop
```

#### Step 1: Hypothesis Formulation
* Identify a single, measurable bottleneck (e.g. SQL slow query, React render cascade, bundle size bloat).
* Formulate an atomic change addressing the root cause (no speculative bundling of multiple unrelated edits).

#### Step 2: Surgical Mutation
* Apply targeted edits strictly adhering to `antislop-code` (minimum necessary lines, no unrequested abstractions).

#### Step 3: Bounded Evaluation & Objective Scalar Metric
* Run an automated benchmark under a strict wall-clock timeout (e.g., 30–120 seconds).
* Evaluate against an objective scalar metric $M$:
  - **Latency / Execution Time**: Lower is better ($M_{\text{new}} < M_{\text{baseline}}$).
  - **Memory / Allocations**: Lower is better ($M_{\text{new}} \le M_{\text{baseline}}$).
  - **Test Pass Rate**: Higher is better (must remain 100% pass).
  - **Bundle Size**: Lower is better ($KB_{\text{new}} < KB_{\text{baseline}}$).

#### Step 4: The Ratchet Gate (Binary Decision)
* **Ratchet Forward (Keep)**: If all regression tests pass AND the scalar metric strictly improves:
  - Create a clean git commit with quantitative evidence in the commit message.
  - Update the baseline: $M_{\text{baseline}} \leftarrow M_{\text{new}}$.
* **Hard Revert (Discard)**: If tests fail, syntax errors occur, or the metric does not improve:
  - Immediately revert workspace to the last clean checkpoint (`step-checkpoint` or `git checkout -- .`).
  - Never keep "partially working" code or accumulate speculative regressions across turns.

---

### 3. Operational Guardrails
1. **Safety Floor**: Weakening assertions or disabling tests to improve the metric is strictly forbidden.
2. **Iteration Ceiling**: Autonomous loops must be bounded (default: max 5–10 iterations) to avoid runaway token consumption.
3. **Evidence Log**: Record each iteration's hypothesis, diff, and metric delta in a compact markdown table.
