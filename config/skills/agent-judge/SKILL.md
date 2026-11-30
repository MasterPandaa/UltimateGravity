---
name: agent-judge
description: "[Agent Workflow Judge & Verification] Enforces task charters, exit-code verification before completion claims, drift detection, and evidence grading. Triggers on: verify completion, charter audit, agent drift. DO NOT USE for unit tests (use qa-audit)."
---

# Agent Judge: Runtime Supervisor & Charter Arbiter

## Core Protocol
- **Charter & Drift**: Initialize Task Charter before delegation; trigger HOLD on scope drift or repeated failures.
- **Iron Law of Verification**: Require fresh command execution and verified exit codes before any completion claim.
- **Playbook**: Read `references/playbook.md` and `references/protocol.md` for scoring rubrics and HOLD gates.

## References (1-Hop)
`references/calibrated-negative-rules-and-loop-gating.md`, `references/cognitive-evaluation-invariants.md`, `references/community-failure-modes-catalog.md`, `references/playbook.md`, `references/protocol.md`, `references/red-team-inquisitor.md`, `references/templates.md`, `references/verification-before-completion.md`
