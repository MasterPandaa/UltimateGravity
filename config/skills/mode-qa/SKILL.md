---
name: mode-qa
description: "[QA, Testing & Evidence] Audit systems (functional, non-functional), write and run unit/E2E/automated tests and test scripts, collect evidence, produce test reports, manuals and user guides, record tutorial videos, check Jira tickets. DO NOT USE for security audits (use mode-security) or feature code (use antislop-code)."
---

# Mode-QA — System Audit, Automated Testing, Evidence, Manuals & Jira

> Invariant: Never weaken tests or invent pass results. Every bug, evidence artifact, and Go/No-Go gate requires fresh tool observation.

## 1. Core QA Protocol
- **2-Pillar System Audits**: Cover Pillar A (Functional: Unit, Integration, E2E, UAT) and Pillar B (Non-Functional: Performance, Usability, Compatibility; delegate Security audits to `/mode-security`). Log unexecuted cells explicitly as `NOT_RUN` or `BLOCKED`.
- **Snapshot-First Playwright E2E**: Drive browser tests via `@playwright/cli` snapshot refs (never brittle sleeps); run one headless browser at a time (8GB RAM guard).
- **Evidence, Manuals & Tutorial Videos**: Produce dashed-border-only Manual Step PDFs, off-camera CDP screencast MP4 tutorials, test scripts, and scrubbed QA evidence reports (`scripts/secret_scrubber.py`).
- **Jira & Post-Incident Reports**: Manage Jira/Confluence/Bitbucket workitems via `twg` CLI and author post-incident reports, outage statements, and blameless RCAs.

## References (1-Hop)
- `references/qa-playbook.md` — Read when designing BVA/EP test suites, Red-Green-Refactor TDD loops, anti-pattern audits, planted-bug gates, or read-only QA inspections.
- `references/system-audit-matrix.md` — Read when executing full 2-pillar Functional vs. Non-Functional system audits, UAT sign-off, and the 8-gate Go/No-Go release workflow.
- `references/compatibility-matrix.md` — Read when building OS, browser, data-upgrade, and network compatibility matrices.
- `references/empirical-usability.md` — Read when measuring Adjusted Wald TCR, SUS scores, and Cognitive Walkthroughs.
- `references/playwright-e2e.md` — Read when automating Playwright CLI E2E runs, auth sessions, tracing, and screenshots.
- `references/manual-step-and-video-guidelines.md` — Read when generating Manual Step PDFs or MP4 tutorial videos with visual QC.
- `references/jira-twg-playbook.md` — Read when querying or updating Jira tickets, Confluence docs, or Bitbucket reviews via `twg`.
- `references/jira-twg-identifiers.md` — Read when resolving Atlassian ARIs, user/team IDs, or Assets Graph objects.
- `references/incident-and-postmortem.md` — Read when drafting post-incident reports, outage statements, SEV triage, or blameless post-mortems.
