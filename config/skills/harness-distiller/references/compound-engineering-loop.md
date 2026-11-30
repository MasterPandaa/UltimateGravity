# The Compound Engineering Lifecycle

> **Pattern Origin**: Absorbed from `everyinc/compound-engineering-plugin` (§8 External Proposal Protocol).

This reference details the 4-stage Compound Engineering lifecycle, ensuring that every unit of engineering work compounds knowledge and systematically lowers friction for future tasks.

---

## 1. The Compounding Invariant

Traditional agent workflows suffer from "engineering amnesia": once a task finishes, the diagnostic insights, edge-case discoveries, and bug fixes are discarded.
**Compound Engineering** mandates that every execution cycle leaves behind durable assets (distilled rules, test assertions, or reference playbooks) so identical friction never reoccurs.

---

## 2. The 4-Stage Compound Loop

```mermaid
flowchart LR
    P["1. PLAN<br/>(Spec & Past Learnings)"]
    --> W["2. WORK<br/>(Surgical Execution)"]
    --> R["3. REVIEW<br/>(The Iron Law Gate)"]
    --> C["4. COMPOUND<br/>(Knowledge Synthesis)"]
    --> P

    style P fill:#1e293b,stroke:#38bdf8,color:#fff
    style W fill:#1e293b,stroke:#a855f7,color:#fff
    style R fill:#1e293b,stroke:#eab308,color:#fff
    style C fill:#1e293b,stroke:#22c55e,color:#fff
```

### Stage 1: Plan (Spec & Historical Memory)
* Decouple research from mutation.
* Ingest existing `references/*.md` and previous session post-mortems before touching code.
* Establish clear seams, non-goals, and boundary invariants.

### Stage 2: Work (Surgical Execution)
* Execute within Minimal Verifiable Blast Radius (MVBR: $\le 50$ lines/file).
* Target root causes rather than cosmetic band-aids.
* Maintain disjoint file ownership in multi-agent delegations.

### Stage 3: Review (The Iron Law Gate & Adversarial Pass)
* Demand deterministic machine proof: compiler exit code 0, test assertions, lint passes.
* Perform adversarial review on edge cases, race conditions, and contract regressions.
* Reject self-declarative claims lacking execution logs.

### Stage 4: Compound (Asset Synthesis & Friction Capture)
* If an unexpected failure occurred, distill the root-cause fix into a permanent rule or reference.
* Convert one-off test assertions into permanent regression test suites.
* Record architectural trade-offs into `CHANGELOG.md` or memory ledger.
