# Full-System Audit Matrix: Functional & Non-Functional Pillars

Canonical orchestration matrix for auditing an entire system across **Functional Testing** (does business logic & feature behavior work?) and **Non-Functional Testing** (is the system secure, fast, usable, and compatible under real-world conditions?).

---

## 1. Two-Pillar Coverage Routing

Every full-system QA audit must evaluate **all 8 domains** below. Never silently omit a pillar—if a domain is out of scope or lacks environment/participants, mark it explicitly as `NOT_RUN` or `BLOCKED` with reason and residual risk.

### Pillar A: Functional Testing

| Domain | Scope & Purpose | Canonical Skill / Reference Routing |
| :--- | :--- | :--- |
| **1. Unit Testing** | Isolated pure logic, domain rules, state reducers, edge math | `references/tdd-loop.md` (Red-Green-Refactor, seams, mutation check), `references/playbook.md` (CRAP `< 10`, CLI pure-logic tests), `library/en/testing-types/` (`boundary-value-testing`, `equivalence-partitioning`, `decision-table-testing`, `property-based-testing`, `mock-quality-review`) |
| **2. Integration Testing** | Module/DB/API contracts, auth boundaries, error handling, idempotency | `references/automation-guild.md` (SuperTest, pytest+HTTPX, REST Assured, Bruno/Postman), `library/en/testing-types/` (`api-contract-testing`, `api-schema-validation`, `api-idempotency-testing`, `api-error-contract-testing`, `database-design-quality-review`, `dependency-failure-testing`) |
| **3. System / E2E Testing** | Complete user journeys across UI, API, and persistence; 4 UI states | `references/core-qa-design.md` (8-Trap Browser Matrix & State Transitions), `playwright-cli/SKILL.md`, `library/en/testing-types/` (`functional-testing`, `ui-test-playwright`, `ui-test-cypress`, `visual-regression-testing`) |
| **4. Acceptance Testing (AC + UAT)** | Business-rule verification against PRD/Approval SSoT & stakeholder UAT sign-off | `library/en/testing-types/acceptance-criteria-review`, `library/en/testing-workflows/product-quality-perspective`, `references/workflows.md` (Go/No-Go) + **§2 UAT Protocol below** |

### Pillar B: Non-Functional Testing

| Domain | Scope & Purpose | Canonical Skill / Reference Routing |
| :--- | :--- | :--- |
| **5. Security Testing** | OWASP Top 10, Auth/RBAC/Session, taint reachability, secret leaks, supply chain | `library/en/testing-types/` (`security-testing`, `api-security-testing`, `authentication-testing`, `authorization-testing`, `session-security-testing`, `threat-modeling`, `secrets-exposure-review`) + [`security-audit/SKILL.md`](file:///C:/Users/Luthfi/.gemini/config/skills/security-audit/SKILL.md) |
| **6. Performance Testing** | Load/stress/spike/soak SLAs (`P95`/`P99`), Core Web Vitals (`LCP`/`CLS`/`INP`), memory leaks | `references/automation-guild.md` (k6, Gatling, JMeter), `references/core-qa-design.md` (CWV), `library/en/testing-types/` (`performance-testing`, `performance-workload-modeling`, `capacity-planning-analysis`) + `debug-optimize-lcp` + [`memory-audit/SKILL.md`](file:///C:/Users/Luthfi/.gemini/config/skills/memory-audit/SKILL.md) |
| **7. Usability Testing** | UX heuristics, WCAG 2.1 AA, plus empirical user metrics (TCR, ToT, SUS, Walkthrough) | Heuristic & A11y: [`ux-audit/SKILL.md`](file:///C:/Users/Luthfi/.gemini/config/skills/ux-audit/SKILL.md), `accessibility-testing`, `a11y-debugging` · Empirical & Walkthrough: **`references/empirical-usability.md`** |
| **8. Compatibility Testing** | Support tiers, Desktop OS, multi-browser/engine, viewports, `N-1`/`N-2` data upgrades, network matrix | **`references/compatibility-matrix.md`** + [`ux-audit/references/device-matrix.md`](file:///C:/Users/Luthfi/.gemini/config/skills/ux-audit/references/device-matrix.md) + `cross-browser-testing` + `mobile-testing` + `api-version-compatibility-testing` |

---

## 2. User Acceptance Testing (UAT) Execution & Sign-Off Protocol

Bridges pre-release engineering QA and formal business/stakeholder acceptance.

### 2.1 Single Source of Truth (SSoT) & Traceability
1. Extract acceptance baselines exclusively from approved business specs (PRD, Client Approval docs, signed user stories, or explicit AC)—**never infer expected business behavior solely from existing code or UI**.
2. If spec, code, and UI conflict, **approved spec wins**; log the delta as a Defect or Requirement Gap. If no spec exists, explicitly mark affected criteria `UNVERIFIED_VS_SPEC`.

### 2.2 UAT Scenario Script Format (4-Column User Story Matrix)
Author scenarios in plain operational/business language (preserve exact UI button/tab labels without translating them):

| Feature | User Story | Step | Expected Result |
| :--- | :--- | :--- | :--- |
| `<Feature>` | As a `<role>`, I want `<goal>` so that `<value>` | 1. Open `<Menu>` | `<Observable business outcome>` |
| `(-)` | `(-)` | 2. Click `Submit` | `<Persisted state & UI confirmation>` |

*(Use `(-)` placeholders only when exporting to merged-cell spreadsheets; expand cleanly if required by target tools.)*

### 2.3 UAT Readiness & Operational Report (Audience-Separated)
Separate **Stakeholder/Client UAT Reports** from **Developer Bug Reports**:
- **Stakeholder / UAT Readiness Report (Business/PM/Client):**
  1. **Module & Build Metadata:** System, module, target URL/environment, build/commit reference (omit internal branches if production), reference spec, date/time, auditor.
  2. **Executive Go/No-Go Verdict:** Open blocker count, pass/fail/blocked counts, business-rule caveats.
  3. **Verification Method & Git/Env Sync:** Live browser/API checks performed, tools used vs. skipped with reasons.
  4. **Operational Test Results Table:** User-POV steps and actual outcomes—**strictly zero source file paths, line numbers, SQL queries, or stack traces**.
  5. **User/PM Self-Verification Playbook:** Step-by-step instructions so non-technical stakeholders can re-verify critical paths independently.
- **Developer Defect Report (`Bug-Dev`):** Contains source file paths, line numbers, API cURL/JSON payloads, DB state logs, and Root Cause Analysis (RCA), without referencing internal QA-only artifact paths unreachable by devs.

### 2.4 Stakeholder UAT Execution & Sign-Off Log
Before closing Acceptance Testing as `PASS`, record explicit stakeholder execution and sign-off:

| UAT ID | Scenario / AC Ref | Stakeholder Tester (Name & Role) | Execution Date | Actual Observed Outcome | Verdict (`PASS` / `FAIL` / `WAIVED`) | Sign-Off / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `UAT-001` | `AC-1.2` | `<Business Owner / PM>` | `<YYYY-MM-DD>` | `<Observed business result>` | `PASS` | `<Signed / Approved>` |

- Waived defects require explicit named stakeholder approval and target remediation owner/date.

---

## 3. Full-System Audit Scorecard (Required Output Summary)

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
