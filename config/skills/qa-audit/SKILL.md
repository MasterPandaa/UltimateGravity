---
name: qa-audit
description: "[QA Strategy, System Audits, TDD & E2E] Unified /qa-audit hub: 2-pillar Functional (Unit, Integration, E2E, UAT) & Non-Functional (Security, Perf, Usability, Compatibility) audits, BVA/EP, TDD, and Playwright checks. DO NOT USE for OS/RAM leaks (use memory-audit)."
---

# QA Audit: Software Quality & Testing Suite

## Core Protocol
- **Full-System Audit (2-Pillar Routing)**: For system-wide audits, evaluate all 8 domains (**Functional**: Unit, Integration, System/E2E, Acceptance/UAT; **Non-Functional**: Security, Performance, Usability, Compatibility) via `references/system-audit-matrix.md` (`NOT_RUN`/`BLOCKED` must be explicit).
- **Test Design**: Apply BVA, Equivalence Partitioning, and Decision Tables before writing tests.
- **TDD & Hygiene**: Follow `references/tdd-loop.md` (Red-Green-Refactor) and purge test smells via `references/test-antipatterns.md`.
- **Usability & Compatibility**: Use `references/empirical-usability.md` for user-metric studies (TCR, ToT, SUS, Cognitive Walkthrough) and `references/compatibility-matrix.md` for OS, browser/engine, data-upgrade, and network matrices.
- **Strict Read-Only Inspection**: When reviewing without code mutations, follow `references/qa-inspector.md` for safe Git checks (`git pull --ff-only`), directory boundaries, and structured reports.
- **Playbook & Live Browser**: Read `references/playbook.md` for Go/No-Go release gating, `playwright-cli` live browser verification, and bug report templates.

## References (1-Hop)
`references/ai-native-qa.md`, `references/antipattern-catalog.md`, `references/automation-guild.md`, `references/compatibility-matrix.md`, `references/core-qa-design.md`, `references/empirical-usability.md`, `references/playbook.md`, `references/qa-inspector.md`, `references/qa-wiki-glossary.md`, `references/skills-composition.md`, `references/skills-graph.md`, `references/skills-index.md`, `references/system-audit-matrix.md`, `references/tdd-loop.md`, `references/test-antipatterns.md`, `references/workflows.md`
