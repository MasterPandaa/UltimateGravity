---
name: harness-distiller
description: "[Harness & RRSI Evolution Engine] Human-reviewed skill distillation helper and RRSI 5-gate quality checker. Triggers on: distill skill, skill quality gate, harness evolution."
---

# Harness-Zero Distiller & Quality Gate

> **Human-Review Hard Gate (SkillsBench)**: NEVER create, promote, or persist a new skill or rule automatically without explicit human review and held-out validation (unreviewed self-generated skills drop pass rates by 8.1-11.5 pp).

## 1. Operating Principles
- **Agent-as-Harness Distillation**: Distill minimal procedural invariants (`SKILL.md <= 60 lines`); offload deterministic checks to scripts.
- **Read `config/agent-principles.md` First**: Every candidate edit must satisfy non-obviousness, low instruction density, applicability preconditions, and non-overlapping descriptions.
- **GUARD Self-Improvement Invariant (arXiv:2611.23476)**:
  - *Soft-HURT Gate*: Promote candidate rules/skills only after paired A/B benchmark gains outweigh regressions, with explicit scoping preconditions to prevent over-triggering.
  - *Directional Regret*: Pin mastered core rules; new edits must fix newly broken behaviors without regressing existing buffer assertions.

## 2. CLI Workflow (Propose -> Human Review -> Verify)
1. **Scan friction** (read-only): `node C:\Users\Luthfi\.gemini\scripts\harness-distiller.js scan`
2. **Draft candidate** (ephemeral scratch only; never write straight to active `config/skills/`): `node C:\Users\Luthfi\.gemini\scripts\harness-distiller.js distill --name <name> --desc "<summary>" --triggers "<when>" --steps "<s1>;<s2>;<s3>"`
3. **Human approval + held-out A/B check**: Present the diff and applicability boundaries to the user; promote only after approval.
4. **Verify L0 & slop gate**: `node C:\Users\Luthfi\.gemini\scripts\harness-distiller.js verify "<path-to-SKILL.md>"` (0 format errors, 0 slop warnings, `<= 60` lines).

## 3. References (1-Hop)
[`references/harness-engineering-pillars.md`](references/harness-engineering-pillars.md) | [`references/compound-engineering-loop.md`](references/compound-engineering-loop.md) | [`references/rrsi-evaluator.md`](references/rrsi-evaluator.md)
