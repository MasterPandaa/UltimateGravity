---
name: qa-audit
description: "[QA Strategy, System Audits, TDD & E2E] Unified /qa-audit hub: 2-pillar Functional (Unit, Integration, E2E, UAT) & Non-Functional (Security, Perf, Usability, Compatibility) audits, BVA/EP, TDD, and Playwright checks. DO NOT USE for OS/RAM leaks (use memory-audit)."
---

# QA Audit: Software Quality & Testing Suite

## Core Protocol
- **Full-System Audit (2-Pillar Routing)**: For system-wide audits, evaluate all 8 domains (**Functional**: Unit, Integration, System/E2E, Acceptance/UAT; **Non-Functional**: Security, Performance, Usability, Compatibility) via `references/system-audit-matrix.md` (`NOT_RUN`/`BLOCKED` must be explicit).
- **Test Design**: Apply BVA, Equivalence Partitioning, and Decision Tables before writing tests.
- **TDD & Hygiene**: Follow `references/tdd-loop.md` (Red-Green-Refactor) and purge test smells via `references/antipattern-catalog.md`.
- **Usability & Compatibility**: Use `references/empirical-usability.md` for user-metric studies (TCR, ToT, SUS, Cognitive Walkthrough) and `references/compatibility-matrix.md` for OS, browser/engine, data-upgrade, and network matrices.
- **Strict Read-Only Inspection**: When reviewing without code mutations, follow `references/qa-inspector.md` for read-only Git checks, directory boundaries, and structured reports.
- **Playbook & Live Browser**: Read `references/playbook.md` for Go/No-Go release gating, `playwright-cli` live browser verification, and bug report templates.

## References (1-Hop)
- `references/playbook.md` — Read when defining Go/No-Go release gates, `playwright-cli` checks, or bug report templates.
- `references/system-audit-matrix.md` — Read when executing full 8-domain Functional and Non-Functional audits.
- `references/tdd-loop.md` — Read when running Red-Green-Refactor test-driven development cycles.
- `references/antipattern-catalog.md` — Read when auditing test suites for flaky sleeps, weak assertions, or mocks abuse.
- `references/workflows.md` — Read when coordinating multi-stage PR, CI, and regression workflows.
- `references/compatibility-matrix.md` — Read when designing OS, browser, viewport, upgrade, or network test matrices.
- `references/empirical-usability.md` — Read when planning TCR, ToT, SUS, or Cognitive Walkthrough usability studies.
- `references/qa-inspector.md` — Read when performing strict read-only codebase inspection without edits.
- `scripts/secret_scrubber.py` — Run when scrubbing secrets or PII from captured QA logs and fixtures.
