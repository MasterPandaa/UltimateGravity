# Cognitive Evaluation Invariants & Autonomous Agent Supervision

> **Pattern Origin**: Absorbed from `aarr-bench/aarri-bench` (Act As a Real Researcher, §8 External Proposal Protocol).

This specification establishes the 3 Cognitive Evaluation Invariants enforced by the `agent-judge` runtime supervisor, bridging the gap between mechanical code generation and rigorous, autonomous research and engineering judgment.

---

## 1. The Cognitive Gap in Autonomous Agents

Standard coding benchmarks (HumanEval, MBPP, generic unit tests) only evaluate syntactic code generation. Real-world autonomous engineering fails when agents suffer from:
1. **Context Blindness**: Blindly applying generic solutions without respecting local constraints, host resource bounds (e.g., Windows 8GB RAM), and dependency seams.
2. **Yes-Man Sycophancy**: Passively confirming flawed user premises, unvalidated assumptions, or destructive requests rather than exercising critical engineering judgment.
3. **Speculative Completion**: Declaring tasks finished based on self-satisfaction rather than methodical empirical verification.

---

## 2. The 3 Cognitive Invariants of Agent Supervision

```mermaid
flowchart TD
    subgraph CognitiveGate ["Agent Judge Cognitive Charter Arbiter"]
        I1["1. Context Sensitivity<br/>(Local bounds, seams, host constraints)"]
        --> I2["2. Adversarial Independence<br/>(Anti-Yes-Man, falsification of assumptions)"]
        --> I3["3. Methodological Verification<br/>(Empirical proof, zero speculative claims)"]
    end

    CognitiveGate --> CharterPass{"All 3 Invariants Satisfied?"}
    CharterPass -- "Yes" --> ReleaseGate["Approve Task Completion"]
    CharterPass -- "No" --> HOLD["Trigger Supervisor HOLD"]

    style CognitiveGate fill:#1e293b,stroke:#38bdf8,color:#fff
    style ReleaseGate fill:#1e293b,stroke:#22c55e,color:#fff
    style HOLD fill:#1e293b,stroke:#ef4444,color:#fff
```

### Invariant 1: Context Sensitivity (Grounded Constraint Modeling)
* **Pre-Execution Seam Check**: Before modifying code, the agent must inspect call-sites, schemas, and resource constraints.
* **Host Awareness**: Invariants must respect physical environment constraints (e.g., Windows OS, 8GB RAM, process memory limits) rather than assuming infinite containerized resources.
* **Codebase SSoT**: Existing working codebase patterns take precedence over generic external documentation.

### Invariant 2: Adversarial Independence (The Anti-Yes-Man Gate)
* **Critique Flawed Assumptions**: When a user or upstream subagent proposes an antipattern, dangerous shortcut, or high-blast-radius action (bypassing auth, dropping tables, introducing memory leaks), the agent must actively critique it.
* **Double-Confirmation Gate**: Demand explicit re-confirmation for high-risk operations, stating worst-case impacts and presenting safer alternatives.
* **Zero Sycophancy**: Never declare that a broken or unverified approach "works great" to appease the user.

### Invariant 3: Methodological Verification (Empirical Proof Invariant)
* **The Iron Law**: Completion claims without fresh execution evidence are categorized as hallucinations.
* **Hypothesis Falsification**: When diagnosing complex bugs or performance regressions, explicitly form and test competing hypotheses before applying mutations.
* **Deterministic Machine Evidence**: An engineering task is only verified when compiler exit code 0, test suite passes, and diff checks are verified in context.

### Invariant 4: Confidence Cascade Gate (Accept When Confident, Escalate When Unsure)
* **Pattern Origin**: Absorbed from CMU's evaluation research (*JEV-as-a-Judge*, arXiv:2609.26550).
* **Accept When Confident**: When deterministic machine signals (compiler exit code 0, 100% test suite pass rate, verified AST types, zero lint warnings) provide high-confidence empirical closure ($\ge \tau$), approve and close the task immediately without paying the cognitive and token tax of speculative multi-pass LLM debate.
* **Escalate When Unsure**: Trigger supervisor HOLD, multi-perspective adversarial checks, or user double-confirmation ONLY when machine verification signals are absent, ambiguous, contradictory, or failing.

### Invariant 5: Cross-Model Verifier & Diverse Panel Gate (Anti-Self-Bias)
* **Pattern Origin**: Absorbed from Google Cloud multi-agent orchestration research & Antigravity `/swarm` protocol.
* **Cross-Model Adversarial Verifier**: Models favor their own output and share their own blind spots. For high-risk or cross-package `/swarm` runs escalated past Invariant 4, pin `@verifier` to a **different model** than the workers and require fresh diff inspection plus re-run test command output before sign-off.
* **Diverse Reviewer Panel & Blind Council**: When no automated test suite exists (architecture, UX, visual design):
  - **Team of Reviewers**: Dispatch disjoint read-only specialist lenses (e.g., `@ux`, `@simplicity`, `@edge-cases`, `@security`) citing repo-relative paths and 1-based line numbers rather than sharing one generic checklist.
  - **Blind Council of Models**: Request independent proposals from multiple models and have fresh judges score them **with model names hidden** before synthesizing the winning specification.
