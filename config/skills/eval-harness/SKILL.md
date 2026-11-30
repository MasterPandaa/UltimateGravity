---
name: eval-harness
description: "[Evaluation-Driven Development Harness] Code-based and model-based grading pipelines, pass@k metrics, and prompt/output regression suites. DO NOT USE for manual exploratory browser QA (use playwright-cli or chrome-devtools)."
---

# Eval Harness (Evaluation-Driven Development)

## Core Rules
- **Tri-Layer Grading**: Prefer deterministic code graders first, model-based rubrics second, human calibration third.
- **Reliability**: Measure `pass@k` and `pass^k` across regression suites; enforce RRSI negative-trigger boundaries.
- **Playbook**: Read `references/playbook.md` for `evals.jsonl` schema, runner pattern, and scorecard format.

## References (1-Hop)
`references/agent-optimization-levers.md`, `references/autonomous-hypothesis-benchmarking.md`, `references/goal-loop-evaluator.md`, `references/llm-red-teaming-and-adversarial-evals.md`, `references/playbook.md`, `references/rag-and-agent-eval-metrics.md`, `references/skill-judge-rubric.md`, `references/web-bench-absorption-framework.md`
