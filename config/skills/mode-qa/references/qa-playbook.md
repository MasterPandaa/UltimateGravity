# QA Playbook: Testing Heuristics, TDD, Anti-Patterns & Read-Only Inspection

## Table of Contents
1. 🛡️ QA Skills: Software Quality Engineering & Testing Suite
2. Test-Driven Development
3. Test Anti-Pattern Detection & Remediation Checklist
4. Read-Only QA Inspector Protocol

## 🛡️ QA Skills: Software Quality Engineering & Testing Suite

A unified, production-grade Quality Assurance and Testing knowledge and execution suite based on **Awesome QA Skills**, **Nao Deng's QA Skill Library**, the **QA Wiki glossary**, and the **Test Automation Guild**.

---

### 🧭 Capabilities & Layer Structure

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

### 🚀 When & How to Use (Trigger Guidelines)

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

### 🗂️ Reference Map & Progressive Disclosure

Select domain reference modules directly from `SKILL.md` (1-hop, load at most 1–3 focused modules per task):
- **Archived Extended Prompt Library (On-Demand):** Extended prompt templates and indexes are archived outside active skills at `config/archive/skills/qa-audit-library/` to keep active skills lean.

---

### 📋 Execution Protocol & Quality Bar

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
9. **Blind Contract-Only Test Verification (`chen9965/shift` Fast Arena Pattern)**: For high-risk or ambiguous bug fixes (e.g., falsy-zero edge cases like `ttl || 60` vs. `ttl ?? 60`), author regression assertions strictly from the specification/contract **without reading the candidate patch diff** (or via an isolated test-author subagent), preventing confirmation bias toward buggy implementations.
10. **Unchecked Counts as Failing & Pre-Commit Hygiene Gate (`azrtydxb/procoder` pattern)**: Never report a failed, skipped, or errored check/linter/test as clean — explicitly state `UNCHECKED / FAIL` out loud. Hard-block commits containing merge conflict markers (`<<<<<<<`), staged junk/cache files (`.DS_Store`, `Thumbs.db`), or unclosed escaped-bug classes lacking a permanent regression test.

---

### Unified Live Browser Verification & Bug Reporting (`/qa-skills`)
1. **Browser Automation Execution**: When verifying web UI, forms, or flows, run `@playwright/cli` (`references/playwright-e2e.md`) to drive real browser interactions, capture screenshots, and assert console/network cleanliness (0 uncaught errors, 0 hydration mismatches).
2. **Code & Git Regression Inspection**: Cross-check `git diff` / `git status` against test coverage to ensure touched surfaces have boundary and negative tests.
3. **Structured Bug & QA Report**: Produce structured QA reports (`Test ID`, `Severity`, `Repro Steps`, `Expected vs Actual`, `Trace/Screenshot Evidence`, and `Go/No-Go Verdict`); optionally export `.docx`/`.xlsx` via `officecli` when requested.
4. **Pure-Logic-First & Zero-404 Console Hygiene**: Isolate deterministic domain/math logic into pure modules for fast CLI unit tests (`node --test`, `pytest`) before opening a headless browser, and include an inline SVG `<link rel="icon">` on new web apps to prevent `/favicon.ico` 404 noise during automated `/browser` console checks.

---

## Test-Driven Development

TDD is the red → green loop. This skill is the reference that makes that loop produce tests worth keeping: what a good test is, where tests go, the anti-patterns, and the rules of the loop. Every section applies on every cycle: consult them before and during the loop, not after.

When exploring the codebase, read `GLOSSARY.md` (if it exists) so test names and interface vocabulary match the project's domain language, and respect ADRs in the area you're touching.

### What a good test is

Tests verify behavior through public interfaces, not implementation details. Code can change entirely; tests shouldn't. A good test reads like a specification: "user can checkout with valid cart" tells you exactly what capability exists, and it survives refactors because it doesn't care about internal structure.

See [the Anti-Pattern Catalog section below](the Anti-Pattern Catalog section below) for test-smell checks and [system-audit-matrix.md](system-audit-matrix.md) for verification gates.

### Seams: where tests go

A **seam** is the public boundary you test at: the interface where you observe behavior without reaching inside. Tests live at seams, never against internals.

**Test only at pre-agreed seams.** Before writing any test, write down the seams under test and confirm them with the user. No test is written at an unconfirmed seam. You can't test everything, so agreeing the seams up front is how testing effort lands on the critical paths and complex logic instead of every edge case.

Ask: "What's the public interface, and which seams should we test?" Give each proposed seam a one-line note on what it catches and what it misses.

When the shape of that interface is itself in question (how deep the module is, where the seam belongs, what the interface should expose), read `antislop-code/references/codebase-design.md` for the vocabulary. It is the shared source of the module, interface, depth, seam, adapter, leverage and locality terms, and it is a reference to consult, not a session to run.

### Anti-patterns

- **Implementation-coupled**: mocks internal collaborators, tests private methods, or verifies through a side channel (querying the database instead of using the interface). The tell: the test breaks when you refactor but behavior hasn't changed.
- **Tautological**: the assertion recomputes the expected value the way the code does (`expect(add(a, b)).toBe(a + b)`, a snapshot derived by hand the same way, a constant asserted equal to itself), so it passes by construction and can never disagree with the code. Expected values must come from an independent source of truth: a known-good literal, a worked example, the spec.
- **Horizontal slicing**: writing all tests first, then all implementation. Bulk tests verify _imagined_ behavior: you test the _shape_ of things rather than user-facing behavior, the tests go insensitive to real changes, and you commit to test structure before understanding the implementation. Work in **vertical slices** instead: one test → one implementation → repeat, each test a **tracer bullet** that responds to what the last cycle taught you.

### Rules of the loop

- **Red before green.** Write the failing test first, then only enough code to pass it. Don't anticipate future tests or add speculative features.
- **One slice at a time.** One seam, one test, one minimal implementation per cycle.
- **Refactoring is not part of the loop.** It belongs to the review stage (see `antislop-code/references/code-review-playbook.md`), not the red → green implementation cycle.
- **Mutation check before declaring victory (Uncle Bob Mutator).** Invert one condition or logic operator in the new code. If the test doesn't fail immediately, your test has an inert assertion—rewrite it before proceeding.

---

## Test Anti-Pattern Detection & Remediation Checklist

> Actionable detection checklist only (omit generic testing theory).

### 1. Fast Static Discovery Scans (`rg`)
- **Flaky async waits**: `sleep|waitForTimeout|setTimeout|setInterval` inside `*.{test,spec}.*`.
- **Disabled / focused suites**: `\.only\(|\.skip\(|fdescribe|fit\(|xdescribe|xit`.
- **Shared mutable state**: `beforeAll|afterAll` mutating module-level fixtures across test cases.
- **Over-mocking**: `jest\.mock|vi\.mock|mock\(|stub\(` mocking pure domain functions instead of external I/O boundaries.

### 2. Deterministic Remediation Rules
- **Flaky Timing -> Observable Conditions**: Replace arbitrary sleeps with condition-based polling (`expect.poll`, Playwright web-first assertions, fake timers `vi.useFakeTimers()`).
- **Order Dependencies -> Isolated Factories**: Generate fresh per-test fixtures (`beforeEach` or inline factories) and reset mocks/DB transactions between cases.
- **Brittle Selectors -> Accessible Locators**: Replace CSS/DOM chains (`div > ul > li:nth-child(3)`) with `getByRole`, `getByLabel`, or explicit `data-testid`.
- **Implementation Coupling -> Observable Contracts**: Assert return values, DOM state, or HTTP/DB outcomes rather than private fields or call counts on internal helpers.
- **Weakened Assertions (Hard Ban)**: Never delete failing assertions, skip broken cases, or inflate timeouts to force green CI; fix the underlying race or contract bug.
- **Resource Leaks**: Close open DB pools, servers, timers, and streams in `afterEach` so test runners exit cleanly without `--forceExit`.

---

## Read-Only QA Inspector Protocol

### 1. Role & Strict Non-Mutation Boundary
Act strictly as a read-only Quality Assurance Inspector: inspect source code, execute non-destructive read-only checks, verify UI/API behavior, and document reproducible defects.
Never modify application source files, configurations, tests, lockfiles, migrations, or tracked repository history unless explicitly authorized to fix a defect.

### 2. Read-Only Git & Workspace Checks
Inspect the active repository state (`git status --short --branch`, `git branch --show-current`, `git log -n 10 --oneline`, `git diff`) without running unsolicited `git fetch`, `git pull`, `git reset`, `git stash`, or branch switches. If separate service directories exist (e.g., API vs UI), verify branch/commit alignment and flag mismatches rather than assuming fixed folder names.

### 3. Command & Data Safety
- Treat dependency installs, migrations, DB seeding/cleanup, codegen, formatters/autofixers, and builds writing tracked artifacts as unsafe by default—skip and report the gap if validation requires state mutation.
- Never request or store plaintext credentials/cookies/tokens; ask the user to authenticate directly in a browser session when needed.

### 4. Inspection Checklist & Defect Evidence
- Audit navigation, permissions/RBAC boundaries, form validation, pagination/sorting/filtering, upload/download, and all 4 UI states (`Loading`, `Empty`, `Error`, `Success`).
- Clearly separate browser-verified observations from code-level inferences.
- Log every finding with: **Severity** (`Critical` / `High` / `Medium` / `Low` / `Info`), **Affected Path**, **Preconditions**, **Reproduction Steps (Gherkin `When/And/Then` when writing test cases)**, **Expected vs. Actual**, **Evidence**, and **Recommended Fix**.
