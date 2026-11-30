---
name: code-review
description: "[Dual-Axis Git PR & Diff Review] Review code changes along two axes: Standards (adherence to repo patterns) and Spec (verifying acceptance criteria compliance). Use when reviewing PRs, commits, or branch diffs. DO NOT USE for deep OWASP vulnerability penetration testing (use security-audit)."
---

# Dual-Axis Git PR & Diff Review

## Core Protocol
- **Axis 1 (Standards)**: Verify adherence to repo conventions, type safety, error handling, and zero code duplication.
- **Axis 2 (Spec)**: Verify every acceptance criterion and edge case is covered by tests.
- **Rubric**: Read `references/playbook.md` for severity classification and review output format.

## References (1-Hop)
`references/playbook.md`
