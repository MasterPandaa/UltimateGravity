---
name: ux-audit
description: "[UX Audit & Multi-Device Responsive Fixer] Unified /ux-audit hub: responsive layouts (mobile to 4K/TV), 21 Laws of UX heuristics, accessibility (a11y), and LCP experience checks. Triggers on: /ux-audit, responsive, mobile-friendly, overflow, ux laws, layout distortion."
---

# UX Audit & Multi-Device Responsive Fixer (`/ux-audit`)

## Core Workflow
1. **Responsive & Layout Audit**: Run `scripts/audit_responsive.py` across small (<640px), medium, and large (>=1600px) zones; replace rigid px/100vh with `clamp()`, `minmax()`, `min-width: 0`, and `100dvh`.
2. **21 Laws of UX & Usability Audit**: Evaluate cognitive friction, Fitts's hit targets (>=44px), Hick's progressive disclosure, Miller's chunking, and Gestalt grouping via `references/laws-of-ux.md`.
3. **A11y & Experience Verification**: Verify overflow, keyboard navigation, contrast, and mobile scroll-depth using `references/diagnosis-checklist.md` and `references/playbook.md` (and `chrome-devtools` `a11y-debugging`/`debug-optimize-lcp` when live).

## References (1-Hop)
`references/laws-of-ux.md`, `references/css-patterns.md`, `references/device-matrix.md`, `references/diagnosis-checklist.md`, `references/frameworks.md`, `references/large-screens-tv.md`, `references/playbook.md`
