# Deep Architecture Investigation & Module Design

## Codebase Design: Deep Modules & Interface Seams

Design **deep modules**: substantial behavior behind a small interface, placed at a clean seam, testable through that interface. Aim for leverage for callers, locality for maintainers, and natural testability.

### Table of Contents
- [Glossary](#glossary)
- [Deep vs Shallow Modules](#deep-vs-shallow-modules)
- [Core Principles](#core-principles)
- [Designing for Testability](#designing-for-testability)
- [Rejected Framings](#rejected-framings)
- [Advanced Design Drills](#advanced-design-drills)

---

### Glossary
Use exact terms consistently:
- **Module**: Anything with an interface and an implementation (function, class, package, or slice).
- **Interface**: Everything a caller must know to use the module correctly—type signatures, invariants, ordering constraints, error modes, required config, and performance characteristics.
- **Implementation**: The internal body of code behind the interface.
- **Depth**: Leverage at the interface—how much behavior a caller or test exercises per unit of interface they must learn.
- **Seam** *(Michael Feathers)*: A location where behavior can be altered without editing in place (where the module's interface lives).
- **Adapter**: A concrete component satisfying an interface at a seam (e.g., Postgres repository vs. in-memory fake).
- **Leverage & Locality**: Callers gain capability from small interfaces; maintainers fix bugs once inside one localized implementation.

---

### Deep vs Shallow Modules
- **Deep module**: Small interface (few methods, simple params) hiding complex, cohesive logic inside.
- **Shallow module** *(avoid)*: Large interface with thin pass-through implementation.

Before finalizing an interface, ask:
1. Can I reduce the number of methods?
2. Can I simplify or group parameters?
3. Can I hide more complexity and invariants inside?

---

### Core Principles
1. **Depth is a property of the interface, not the implementation**: A deep module may use private internal seams for its own tests without exposing them to callers.
2. **The Deletion Test**: Imagine deleting the module. If complexity disappears, it was a useless pass-through; if complexity reappears across N callers, it earns its keep.
3. **The Interface Is the Test Surface**: Callers and tests cross the same seam. Needing to test *past* the interface signals a wrong seam.
4. **Two Adapters Make a Real Seam**: One adapter is a hypothetical seam; introduce abstraction seams only when real variance exists.

---

### Designing for Testability
1. **Accept dependencies, do not instantiate them internally**: Inject `paymentGateway` instead of calling `new StripeGateway()` inside domain logic.
2. **Return values rather than mutating caller state**: Prefer pure `calculateDiscount(cart): Discount` over mutating `cart.total` in place.
3. **Keep surface area small**: Fewer methods and parameters yield faster, more resilient test suites.

---

### Rejected Framings
- **Depth as lines-of-implementation / lines-of-interface**: Rewards code padding; measure depth by caller leverage instead.
- **"Interface" as only TypeScript syntax**: Too narrow; include invariants, failure modes, and ordering guarantees.
- **"Boundary"**: Overloaded with DDD bounded contexts; use **seam** or **interface**.

---

### Advanced Design Drills
- **Deepening a Cluster**: Classify module dependencies (pure logic, local I/O, external services), push I/O behind adapters at real seams, and replace thin wrapper tests with interface-level behavior tests.
- **Design It Twice**: For high-leverage core modules, sketch 2–3 radically different interface shapes first and compare them on depth, locality, and seam placement before implementing.
- **Rederive from First Principles**: When onboarding onto an unfamiliar subsystem, derive why each seam exists from its constraints (consistency, latency, failure modes) before refactoring.

---

## Deep Architecture Investigation & Understanding-First Synthesis

> **Pattern Origin**: Absorbed from `shareAI-lab/lab-skills` (`research-analysis/deep-architecture-research` & `understanding-first-report`).  
> **Purpose**: Clarify ambiguous problem spaces, reconstruct cross-turn engineering intent, and trace ground-truth source evidence before committing to structural changes.

---

### 1. The Investigation Triad

Before modifying legacy architecture or choosing technical dependencies, execute the 3-point investigative probe:

1. **Source-Level Ground Truth**: Inspect real source implementations, type contracts, and runtime exports rather than trusting outdated marketing claims, forum posts, or abstract documentation.
2. **Commit & Architectural History**: Trace `git log -S` and PR discussion records to understand *why* current constraints or idiosyncrasies were originally introduced.
3. **Calibrated Edge Boundary**: Identify breaking updates, platform limitations (e.g. Windows paths, memory footprints), and disputed scenarios before writing code.

---

### 2. Understanding-First Problem Space Synthesis

When returning to extended, multi-turn technical sessions or complex user requests:

1. **Quote Anchor**: Quote the exact original user requirement or problem statement before providing technical analysis.
2. **Context Reconstruction**: Identify what is established fact, what is an active hypothesis, and what questions remain open.
3. **Spatial Problem Mapping**: Use structured ASCII/Markdown maps to represent dependencies, conflict boundaries, and architectural layers rather than flat, unstructured bullet lists.
4. **Attention-Friendly Decision Order**: Present recommendations in reverse cognitive load order:
   - *Decision & Core Verdict* (Immediate 1-line answer)
   - *Concrete Evidence & Proof Points* (Code diffs, test logs)
   - *Underlying Trade-offs & Invariants* (Memory, complexity, maintenance cost)
   - *Next Action* (Specific 1-click step)
