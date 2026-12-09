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
- `references/playbook.md` — Read when orchestrating multi-device layout fixes (`clamp()`, `minmax()`, `100dvh`) and verification loops.
- `references/css-patterns.md` — Read when fixing responsive grids, flex wrapping, fluid typography, or container queries.
- `references/diagnosis-checklist.md` — Read when triaging horizontal overflow, clipped text, or touch-target failures.
- `references/laws-of-ux.md` — Read when evaluating cognitive load, Fitts's targets, Hick's progressive disclosure, or Gestalt grouping.
- `references/device-matrix.md` — Read when selecting mobile, tablet, desktop, or wide viewport breakpoints for checks.
- `references/large-screens-tv.md` — Read when designing or auditing 1600px+, 4K, ultrawide, or connected TV layouts.
- `references/frameworks.md` — Read when applying responsive patterns in React, Next.js, Tailwind, or CSS frameworks.
