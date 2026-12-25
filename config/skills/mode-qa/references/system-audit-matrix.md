# Full-System Audit Matrix & Cross-Stage QA Workflows

## Table of Contents
1. Full-System Audit Matrix: Functional & Non-Functional Pillars
2. QA Cross-Stage Testing Workflows

## Full-System Audit Matrix: Functional & Non-Functional Pillars

Canonical orchestration matrix for auditing an entire system across **Functional Testing** (does business logic & feature behavior work?) and **Non-Functional Testing** (is the system secure, fast, usable, and compatible under real-world conditions?).

---

### 1. Two-Pillar Coverage Routing

Every full-system QA audit must evaluate **all 8 domains** below. Never silently omit a pillar—if a domain is out of scope or lacks environment/participants, mark it explicitly as `NOT_RUN` or `BLOCKED` with reason and residual risk.

#### Pillar A: Functional Testing

| Domain | Scope & Purpose | Canonical Skill / Reference Routing |
| :--- | :--- | :--- |
| **1. Unit Testing** | Isolated pure logic, domain rules, state reducers, edge math | `references/qa-playbook.md` (Red-Green-Refactor, seams, mutation check), `references/qa-playbook.md` (CRAP `< 10`, CLI pure-logic tests, 2/3-value BVA & EP) |
| **2. Integration Testing** | Module/DB/API contracts, auth boundaries, error handling, idempotency | SuperTest, pytest+HTTPX, or REST/contract schema, idempotency & dependency-failure tests |
| **3. System / E2E Testing** | Complete user journeys across UI, API, and persistence; 4 UI states | `playwright-cli/SKILL.md` (Playwright E2E, browser state transitions & visual checks) |
| **4. Acceptance Testing (AC + UAT)** | Business-rule verification against PRD/Approval SSoT & stakeholder UAT sign-off | `references/the Cross-Stage Workflows section below` (Go/No-Go & Product Quality perspective) + **§2 UAT Protocol below** |

#### Pillar B: Non-Functional Testing

| Domain | Scope & Purpose | Canonical Skill / Reference Routing |
| :--- | :--- | :--- |
| **5. Security Testing** | OWASP Top 10, Auth/RBAC/Session, taint reachability, secret leaks, supply chain | [`mode-security/SKILL.md`](file:///C:/Users/Luthfi/.gemini/config/skills/mode-security/SKILL.md) (OWASP, auth/session, threat modeling, `scripts/secret_scrubber.py`) |
| **6. Performance Testing** | Load/stress/spike/soak SLAs (`P95`/`P99`), Core Web Vitals (`LCP`/`CLS`/`INP`), memory leaks | k6/JMeter load checks + CWV (`LCP`/`CLS`/`INP`) + `debug-optimize-lcp` + [`mode-security/SKILL.md`](file:///C:/Users/Luthfi/.gemini/config/skills/mode-security/references/windows-memory-leak.md) |
| **7. Usability Testing** | UX heuristics, WCAG 2.1 AA, plus empirical user metrics (TCR, ToT, SUS, Walkthrough) | Heuristic & A11y: [`antislop-ui/SKILL.md`](file:///C:/Users/Luthfi/.gemini/config/skills/antislop-ui/SKILL.md), `accessibility-testing`, `a11y-debugging` · Empirical & Walkthrough: **`references/empirical-usability.md`** |
| **8. Compatibility Testing** | Support tiers, Desktop OS, multi-browser/engine, viewports, `N-1`/`N-2` data upgrades, network matrix | **`references/compatibility-matrix.md`** + [`antislop-ui/reference/device-matrix.md`](file:///C:/Users/Luthfi/.gemini/config/skills/antislop-ui/reference/device-matrix.md) + `cross-browser-testing` + `mobile-testing` + `api-version-compatibility-testing` |

---

### 2. User Acceptance Testing (UAT) Execution & Sign-Off Protocol

Bridges pre-release engineering QA and formal business/stakeholder acceptance.

#### 2.1 Single Source of Truth (SSoT) & Traceability
1. Extract acceptance baselines exclusively from approved business specs (PRD, Client Approval docs, signed user stories, or explicit AC)—**never infer expected business behavior solely from existing code or UI**.
2. If spec, code, and UI conflict, **approved spec wins**; log the delta as a Defect or Requirement Gap. If no spec exists, explicitly mark affected criteria `UNVERIFIED_VS_SPEC`.

#### 2.2 UAT Scenario Script Format (4-Column User Story Matrix)
Author scenarios in plain operational/business language (preserve exact UI button/tab labels without translating them):

| Feature | User Story | Step | Expected Result |
| :--- | :--- | :--- | :--- |
| `<Feature>` | As a `<role>`, I want `<goal>` so that `<value>` | 1. Open `<Menu>` | `<Observable business outcome>` |
| `(-)` | `(-)` | 2. Click `Submit` | `<Persisted state & UI confirmation>` |

*(Use `(-)` placeholders only when exporting to merged-cell spreadsheets; expand cleanly if required by target tools.)*

#### 2.3 UAT Readiness & Operational Report (Audience-Separated)
Separate **Stakeholder/Client UAT Reports** from **Developer Bug Reports**:
- **Stakeholder / UAT Readiness Report (Business/PM/Client):**
  1. **Module & Build Metadata:** System, module, target URL/environment, build/commit reference (omit internal branches if production), reference spec, date/time, auditor.
  2. **Executive Go/No-Go Verdict:** Open blocker count, pass/fail/blocked counts, business-rule caveats.
  3. **Verification Method & Git/Env Sync:** Live browser/API checks performed, tools used vs. skipped with reasons.
  4. **Operational Test Results Table:** User-POV steps and actual outcomes—**strictly zero source file paths, line numbers, SQL queries, or stack traces**.
  5. **User/PM Self-Verification Playbook:** Step-by-step instructions so non-technical stakeholders can re-verify critical paths independently.
- **Developer Defect Report (`Bug-Dev`):** Contains source file paths, line numbers, API cURL/JSON payloads, DB state logs, and Root Cause Analysis (RCA), without referencing internal QA-only artifact paths unreachable by devs.

#### 2.4 Stakeholder UAT Execution & Sign-Off Log
Before closing Acceptance Testing as `PASS`, record explicit stakeholder execution and sign-off:

| UAT ID | Scenario / AC Ref | Stakeholder Tester (Name & Role) | Execution Date | Actual Observed Outcome | Verdict (`PASS` / `FAIL` / `WAIVED`) | Sign-Off / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `UAT-001` | `AC-1.2` | `<Business Owner / PM>` | `<YYYY-MM-DD>` | `<Observed business result>` | `PASS` | `<Signed / Approved>` |

- Waived defects require explicit named stakeholder approval and target remediation owner/date.

---

### 3. Full-System Audit Scorecard (Required Output Summary)

Include this 8-row scorecard at the top of any full-system audit report:

| Pillar | Domain | Status (`PASS` / `FAIL` / `PARTIAL` / `BLOCKED` / `NOT_RUN`) | Evidence / Method | Key Risks or Gaps |
| :--- | :--- | :--- | :--- | :--- |
| Functional | 1. Unit Testing | | | |
| Functional | 2. Integration Testing | | | |
| Functional | 3. System / E2E Testing | | | |
| Functional | 4. Acceptance Testing (UAT) | | | |
| Non-Functional | 5. Security Testing | | | |
| Non-Functional | 6. Performance Testing | | | |
| Non-Functional | 7. Usability Testing | | | |
| Non-Functional | 8. Compatibility Testing | | | |

---

## QA Cross-Stage Testing Workflows
Source: Awesome QA Skills (`testing-workflows`) & [inaodeng.com/en/qaskills/](https://inaodeng.com/en/qaskills/)

A structured guide for executing end-to-end testing workflows and multi-role quality synthesis.

---

### 1. Workflow Catalog

| Workflow | Primary Purpose | Key Activities |
| :--- | :--- | :--- |
| **`discover-testing`** | Pre-execution skill router. | Evaluates request goal & capability layer, selecting exactly 1 primary testing skill (+ at most 1 helper). |
| **`daily-testing-workflow`** | Daily cadence testing routine. | Morning plan alignment, test execution, defect triage & retesting, end-of-day quality sign-off. |
| **`sprint-testing-workflow`** | Iteration / Sprint lifecycle QA. | Sprint planning acceptance criteria review, in-sprint testing, sprint review readiness, retrospective defect analysis. |
| **`release-testing-workflow`** | Pre-release to post-release governance. | Regression scope selection, release sanity, Go/No-Go decision matrix, release notes audit, post-deployment smoke & monitoring. |
| **`multi-role-quality-synthesis`** | Unified quality view across roles. | Consolidates disparate reports from QA, Product, UX, Tech, and Delivery into a single actionable quality executive summary without losing nuances. |

---

### 2. Multi-Role Quality Perspectives

When assessing a feature, system change, or release, evaluate quality through the 5 essential perspectives:

1. **QA Quality Perspective (`qa-quality-perspective`):**
   - Testability of code and architecture.
   - Risk-driven test coverage (happy paths vs boundary vs negative).
   - Defect severity, blast radius, and edge case exposure.
   - Clear criteria for testing completion.

2. **Product Quality Perspective (`product-quality-perspective`):**
   - Business value delivery and user story intent.
   - Acceptance criteria completeness (Given-When-Then clarity).
   - Business rule consistency across user segments.
   - Compliance, billing, and transactional integrity.

3. **UX Quality Perspective (`ux-quality-perspective`):**
   - Information architecture and layout hierarchy.
   - Interaction states (loading, empty, success, error, partially disabled).
   - Responsive behavior across breakpoints (mobile, tablet, desktop).
   - Accessibility (WCAG 2.1 AA, color contrast, keyboard navigable, screen reader labels).

4. **Technical Quality Perspective (`technical-quality-perspective`):**
   - API contract stability and backward compatibility.
   - Database schema migrations, indexing, and transactional boundaries.
   - Observability (structured logging, tracing spans, Prometheus metrics).
   - Error handling, timeouts, retries, and circuit breakers.

5. **Project Delivery Perspective (`project-delivery-perspective`):**
   - Schedule, milestone constraints, and deployment dependencies.
   - Go/No-Go trade-offs and residual risk acceptance.
   - Rollback procedures and feature flag fallback configurations.

---

### 3. Release Go/No-Go Decision Matrix

Evaluate the following criteria before signing off on any production release:

| Gate | Requirement | Status / Action |
| :--- | :--- | :--- |
| **Critical Defects** | Zero unresolved Blockers or P0/P1 bugs. | If open: **NO-GO** unless temporary workaround approved by Stakeholders. |
| **Automated Tests** | 100% pass rate on smoke suite; >98% on regression suite. | Investigate and fix failures before approval. |
| **Acceptance / UAT** | Business/spec traceability verified; critical stakeholder UAT scenarios signed off (`references/system-audit-matrix.md`). | Block release if UAT acceptance criteria fail or remain unverified without waiver. |
| **Performance SLA** | P95 latency and error rate within predefined SLA; Core Web Vitals (`LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`). | Reject if regression >15% compared to baseline. |
| **Security Scan** | Clean SAST, DAST, and dependency vulnerability scans (`mode-security`). | Patch or obtain CVE waiver. |
| **Usability & A11y** | WCAG 2.1 AA compliance (`antislop-ui`), zero critical heuristic/flow blockers (`references/empirical-usability.md`). | Fix major flow blockers or document risk. |
| **Compatibility** | Tier 1 support matrix green across target OS/browsers, `N-1`/`N-2` upgrades, and slow/offline networks (`references/compatibility-matrix.md`). | Fix Tier 1 blockers; mark untested environments explicitly as residual risk. |
| **Rollback Plan** | Tested rollback script, database down-migration verified. | Mandatory requirement for **GO**. |
