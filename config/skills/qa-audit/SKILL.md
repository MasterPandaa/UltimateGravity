---
name: qa-audit
description: "[QA Strategy, TDD, Live Browser & Reporting] Unified /qa-audit hub: BVA, Equivalence Partitioning, Red-Green-Refactor TDD, Playwright E2E browser checks, read-only QA inspection, bug triage, and QA reporting. DO NOT USE for OS/RAM memory leaks (use memory-audit)."
---

# QA Audit: Software Quality & Testing Suite

## Core Protocol
- **Test Design**: Apply BVA, Equivalence Partitioning, and Decision Tables before writing tests.
- **TDD & Hygiene**: Follow `references/tdd-loop.md` (Red-Green-Refactor) and purge test smells via `references/test-antipatterns.md`.
- **Strict Read-Only Inspection**: When reviewing without code mutations, follow `references/qa-inspector.md` for safe Git checks (`git pull --ff-only`), directory boundaries, and structured reports.
- **Playbook & Live Browser**: Read `references/playbook.md` for Go/No-Go release gating, `playwright-cli` live browser verification, and bug report templates.

## References (1-Hop)
`references/ai-native-qa.md`, `references/antipattern-catalog.md`, `references/automation-guild.md`, `references/core-qa-design.md`, `references/playbook.md`, `references/qa-inspector.md`, `references/qa-wiki-glossary.md`, `references/skills-composition.md`, `references/skills-graph.md`, `references/skills-index.md`, `references/tdd-loop.md`, `references/test-antipatterns.md`, `references/workflows.md`
