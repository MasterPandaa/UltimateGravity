---
name: antislop-ui
description: "[UI, Frontend, Design & Motion] Design and build UIs, websites, frontend, component libraries, design systems and tokens, web animations and motion effects (GSAP/CSS), UX/responsive/a11y audits, design review. DO NOT USE for standalone media assets like images, video, 3D or logos (use mode-creative) or backend code (use antislop-code)."
version: 4.10.1
user-invocable: true
license: Apache 2.0
---

# Antislop-UI — UI Design, Frontend Craft, UX Audits & Web Motion

## 1. Two-Tier UI Execution Routing (Prevent Bloat & `PRODUCT.md` Deadlocks)
- **Tier 1 — Fast-Track (`<= 12 KB`, 1–3 files)**: Read ONLY `reference/craft-floor.md` + `reference/optical-interface-craft.md` (+ 1 command ref such as `polish.md`, `typeset.md`, `colorize.md`, or `shadcn-ui.md`). Skip `init.md`/`PRODUCT.md`, implement all 4 UI states, run `C:\Users\Luthfi\.gemini\config\skills\antislop-ui\scripts\impeccable.cmd detect --json <files>`, and verify visually.
- **Tier 2 — Full Design System / Greenfield**: Run `impeccable.cmd context` and follow `reference/playbook.md`. Use local fallbacks in `reference/degraded/` for upstream reviewers; route standalone media/logos/3D to `/mode-creative`, AI watermark cleanup to `/antislop-writing`, and visual-attention saliency heatmaps to `/heatmap-audit`.

## 2. Non-Negotiable Visual, UX & Web Motion Invariants
- **Modes & Anti-Slop Floor**: Match intent (*Persuade*, *Operate*, *Read*, *Experience*); enforce One Hero One Action, no raw `#000000`/`#FFFFFF`, no nested card-in-card, no default beige-serif/neon-purple (`reference/craft-floor.md`).
- **Optical & 21 UX Laws SSoT**: Enforce concentric radius ($R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$), `tabular-nums`, `>= 44px` targets (`reference/optical-interface-craft.md`), and Gestalt/21 Laws of UX (`reference/laws-of-ux.md`).
- **Tokens & Icons**: Maintain 3-layer W3C DTCG tokens (`reference/token-architecture.md`), `DESIGN.md` (`reference/design-md-spec.md`), and `24x24` `currentColor` icons (`reference/icon-design-system.md`).
- **Responsive, A11y & Web Motion**: Verify multi-device viewports (mobile–4K/TV) and 75%/100%/150% zoom; animate GPU-composited properties only (`x`, `y`, `scale`, `opacity`), honor `prefers-reduced-motion`, and clean up GSAP/ScrollTrigger lifecycles.

## References (1-Hop)
- `reference/playbook.md` — Read when running full Tier-2 design system creation or major redesigns.
- `reference/craft-floor.md` — Read when building or reviewing any UI surface for craft floor & anti-slop gates.
- `reference/optical-interface-craft.md` — Read when checking concentric radius, typography rhythm, and hit targets.
- `reference/laws-of-ux.md` — Read when auditing UX heuristics, Hick/Fitts/Jakob laws, or pricing/urgency honesty.
- `reference/token-architecture.md` — Read when authoring W3C DTCG tokens, `design-system-playbook.md`, or `component-tokens.md`.
- `reference/design-md-spec.md` — Read when creating or updating `DESIGN.md`.
- `reference/pixel-reference-spec.md` — Read when reproducing a UI 1:1 from screenshots/recordings/live links or extracting a measured `DESIGN.md`.
- `reference/icon-design-system.md` — Read when authoring or auditing `24x24` UI SVG icons.
- `reference/shadcn-ui.md` — Read when building or theming shadcn/ui components and Tailwind integrations.
- `reference/ux-playbook.md` — Read when running end-to-end multi-device responsive, a11y, and LCP audits.
- `reference/device-matrix.md` — Read when checking viewport breakpoints (mobile to 4K/TV) and 75%/100%/150% zoom.
- `reference/diagnosis-checklist.md` — Read when diagnosing layout overflow, feed prioritization, or outcome-driven CTAs.
- `reference/css-patterns.md` — Read when applying logical CSS properties, spatial grouping, and DOM reading order fixes.
- `reference/frameworks.md` — Read when applying responsive fixes in Tailwind, Next.js, or React Native.
- `reference/large-screens-tv.md` — Read when adapting layouts for ultrawide, 4K, or TV displays.
- `reference/gsap-scroll.md` — Read when implementing GSAP ScrollTrigger, timelines, or React `useGSAP` cleanup.
- `reference/motion-thinking.md` — Read when planning motion arcs, spring physics (`animate.md`), and choreography.
- `reference/routing.md` — Read when choosing specific impeccable sub-commands (`clarify.md`, `polish.md`, `android.md`, `degraded/*`).
