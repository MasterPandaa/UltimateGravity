# 🛡️ QA Skills: Software Quality Engineering & Testing Suite

A unified, production-grade Quality Assurance and Testing knowledge and execution suite based on **Awesome QA Skills**, **Nao Deng's QA Skill Library**, the **QA Wiki glossary**, and the **Test Automation Guild**.

---

## 🧭 Capabilities & Layer Structure

The suite organizes software quality engineering across **4 Capability Layers** and **Cross-Stage Workflows**:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                   Cross-Stage Testing Workflows                        │
│   discover-testing · daily-testing-workflow · sprint-testing-workflow │
│   release-testing-workflow · multi-role-quality-synthesis              │
└────────────────────────────────────────────────────────────────────────┘
                                    │
       ┌────────────────────────────┼────────────────────────────┐
       ▼                            ▼                            ▼
┌──────────────┐             ┌──────────────┐             ┌──────────────┐
│   Core QA    │             │ Engineering  │             │  Production  │
│    Skills    │             │  QA Skills   │             │   Quality    │
└──────────────┘             └──────────────┘             └──────────────┘
                                    │
                                    ▼
                             ┌──────────────┐
                             │  AI Native   │
                             │  QA Skills   │
                             └──────────────┘
```

1. **Cross-Stage Workflows:** End-to-end orchestration across requirements discovery, daily testing routines, sprint iterations, and release Go/No-Go gates.
2. **Core QA Skills:** Requirements analysis, test strategy, test case generation, test case reviews, and formal heuristics (BVA, Equivalence Partitioning, Decision Tables, Pairwise, State Transitions).
3. **Engineering QA Skills:** API testing (contracts, idempotency, rate limits), UI automation (Playwright, Cypress), performance engineering (k6, Gatling, JMeter), security, and CI integration.
4. **Production Quality Skills:** Release verification, synthetic monitoring, distributed tracing, metrics anomaly analysis, and incident root cause analysis.
5. **AI Native QA Skills:** Testing AI-enabled features, LLM evaluations, RAG pipelines, prompt injection / safety boundaries, and Autonomous Agent verification (tool use, loops, memory, recovery).

---

## 🚀 When & How to Use (Trigger Guidelines)

Activate this skill whenever the user or task involves:
- **Writing, reviewing, or improving test cases:** Unit, integration, E2E, manual, or automated tests.
- **Designing test strategies or quality plans:** From PRDs, user stories, or architecture specs.
- **API testing:** REST, GraphQL, or gRPC contract testing, error contracts, idempotency, or pagination.
- **UI & Browser test automation:** Playwright, Cypress, Selenium, or WebdriverIO.
- **Performance & Load testing:** Workload modeling, stress/spike testing with k6, Gatling, or JMeter.
- **Security & Reliability:** Auth/authz testing, rate limiting, SQL/XSS/injection testing, fault injection.
- **Testing AI / LLM / Agent systems:** RAG fidelity, hallucination evaluation, prompt injection, agent loops, agent tool call assertions.
- **Release governance:** Go/No-Go sign-offs, defect triage, regression test selection, release checklists.

---

## 🗂️ Reference Map & Progressive Disclosure

When deeper domain specifics, templates, or checklists are required, read the matching reference file:

- **[System Audit Matrix & UAT](references/system-audit-matrix.md):** 2-pillar Functional (Unit, Integration, E2E, UAT Sign-off) vs. Non-Functional (Security, Performance, Usability, Compatibility) audit scorecard and stakeholder UAT templates.
- **[Compatibility Matrix](references/compatibility-matrix.md):** Support tier policies, pairwise pruning, Desktop OS, browser/engine, `N-1`/`N-2` data upgrades, and network condition matrices.
- **[Empirical Usability](references/empirical-usability.md):** Study design, Task Completion Rate (Adjusted Wald CI), Time-on-Task, Misclick/Error taxonomy, SUS scoring, Think-Aloud, and Cognitive Walkthroughs.
- **[Catalog & Inventory](references/skills-index.md):** Complete catalog of all 164 individual skills with canonical IDs.
- **[Composition Routes](references/skills-composition.md):** Pre-mapped combinations pairing 1 primary skill with at most 1 helper.
- **[Cross-Stage Workflows](references/workflows.md):** Daily, sprint, and release workflows, Go/No-Go decision matrix, and 5 quality perspectives (QA, Product, UX, Tech, Delivery).
- **[Core QA Test Design](references/core-qa-design.md):** Formal testing techniques (2/3-value BVA, Equivalence Partitioning, Decision Tables, Pairwise, State Machines).
- **[Test Automation Guild](references/automation-guild.md):** Architecture guides for Playwright, Cypress, REST Assured, pytest, k6, Gatling, and CI/CD pipelines.
- **[QA Wiki Glossary](references/qa-wiki-glossary.md):** Comprehensive definitions of testing types, test pyramids, test doubles, flaky tests, and quality gates.
- **[AI Native QA & Agent Testing](references/ai-native-qa.md):** In-depth testing guides for LLMs, RAG systems, prompt injections, and autonomous agents.
- **[Detailed Prompt & Template Library](library/):** Complete library of canonical prompts, output templates, and evals under `library/en/` and `library/zh/`.

---

## 📋 Execution Protocol & Quality Bar

When producing testing outputs (test plans, cases, automation scripts, or reviews), always adhere to:

1. **Evidence-Based & Traceable:** Map every test case to a specific requirement, acceptance criterion, or risk.
2. **Clear Preconditions & Exact Expected Results:** State initial state, exact input data, and unambiguous expected assertions (status codes, state changes, UI elements).
3. **Balanced Coverage (Happy + Boundary + Negative):** Never output only happy-path scenarios. Always include edge cases, boundary values, and error-handling conditions.
4. **Actionable Automation:** Provide runnable, self-contained automation code (e.g., Playwright or pytest scripts) that avoids brittle locators and hardcoded sleeps.
5. **Human-in-the-Loop Clarity:** When evaluating release readiness, clearly distinguish between blocker defects, acceptable risks, and human-decision items.
6. **Universal Anti-Anchor Bias & Stale QA Invalidation**: Legacy test cases, past green reports, and existing automated test scripts are **STRICTLY PROHIBITED** from being treated as "ground truth". Requirements change, code evolves, and dependencies shift over time. An old test passing often merely means it is testing defunct invariants or completely missing newly introduced regressions in touched surfaces. Always re-verify current requirements, query the change impact surface (via Graphify/dependency tree), invalidate stale test scripts, and write new assertions reflecting modern expectations. Never certify a release based on obsolete green suites.
   - **Code-Hash Proof Staleness & Planted-Bug Gate** (`100x-engineer-skill`): Bind test receipts to the touched code's current hash/diff; any subsequent edit marks prior passing evidence `stale` until re-executed, and new property/regression assertions must fail on a planted bug before counting as green.
7. **Live Browser Visual & Console Gate (UI Testing)**: For frontend surfaces, headless compiler or unit tests passing is NOT sufficient. The tester must verify live browser rendering, inspect console logs for React hydration errors (e.g. `<button>` inside `<Link>`), and assert that all 4 UI states (loading, empty, error, success) render properly without layout shifts.
8. **Uncle Bob Engineering Discipline (CRAP Metric & Mutation Testing Gate)**:
   - **CRAP Score Ceiling ($\text{CRAP} < 10$)**:
     $$\text{CRAP}(m) = \text{comp}(m)^2 \times (1 - \text{cov}(m))^3 + \text{comp}(m)$$
     Functions with high cyclomatic complexity must be balanced with high test coverage. Methods scoring $\text{CRAP} \ge 10$ are classified as *Change Risk Anti-Patterns* (extreme regression risk) and are blocked from release until complexity is refactored or coverage is expanded.
   - **Mutation Testing Verification (Anti-Inert Assertion Gate)**:
     A 100% green test suite does not guarantee logical correctness if assertions are inert or superficial. Perform logic mutation testing (e.g. invert conditionals like `>` to `<=`, or flip boolean return values). If the test suite remains green, the tests are brittle/defective and must be hardened with specific assertions.
   - **Testing Behavior Over Implementation (Seam Invariance)**:
     Tests must strictly assert behavior at public interface seams. Mocking or directly asserting private internal state is prohibited to prevent brittle test failures during refactoring.

---

## Unified Live Browser Verification & Bug Reporting (`/qa-skills`)
1. **Browser Automation Execution**: When verifying web UI, forms, or flows, run `playwright-cli` (`C:\Users\Luthfi\.gemini\config\skills\playwright-cli\SKILL.md`) to drive real browser interactions, capture screenshots, and assert console/network cleanliness (0 uncaught errors, 0 hydration mismatches).
2. **Code & Git Regression Inspection**: Cross-check `git diff` / `git status` against test coverage to ensure touched surfaces have boundary and negative tests.
3. **Structured Bug & QA Report**: Produce structured QA reports (`Test ID`, `Severity`, `Repro Steps`, `Expected vs Actual`, `Trace/Screenshot Evidence`, and `Go/No-Go Verdict`); optionally export `.docx`/`.xlsx` via `officecli` when requested.
4. **Pure-Logic-First & Zero-404 Console Hygiene**: Isolate deterministic domain/math logic into pure modules for fast CLI unit tests (`node --test`, `pytest`) before opening a headless browser, and include an inline SVG `<link rel="icon">` on new web apps to prevent `/favicon.ico` 404 noise during automated `/browser` console checks.
