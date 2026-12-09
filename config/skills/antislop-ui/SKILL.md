---
name: antislop-ui
description: "[Frontend Visual UI, Tokens & Design System] Layout hierarchy, typography, 3-layer W3C DTCG tokens, DESIGN.md, shadcn/ui, 24x24 icons, and Fast-Track UI craft. DO NOT USE for backend APIs or raster image prompts."
version: 4.10.1
user-invocable: true
argument-hint: "[shape · audit|critique · animate|bolder|colorize|delight|layout|overdrive|quieter|typeset · adapt|clarify|distill · harden|onboard|optimize|polish · init|document|extract|live|generate|foundations] [target]"
license: Apache 2.0
---

# Antislop-UI (`/antislop-ui`): Visual Craft, Tokens & 2-Tier Execution

## 1. Two-Tier Execution Routing (Prevent Context Bloat & `PRODUCT.md` Deadlocks)
- **Tier 1 — Fast-Track (`<= 12 KB` Context, Zero `PRODUCT.md` / Decision-Page Blockers)**:
  - *Scope*: Component builds, layout/style fixes, single cards/modals/sections, rapid UI prototypes, or 1–3 file frontend tasks where the user wants immediate UI output.
  - *Load*: Read ONLY [reference/craft-floor.md](reference/craft-floor.md) and [reference/optical-interface-craft.md](reference/optical-interface-craft.md) (+ 1 specific command ref such as `polish.md`, `typeset.md`, `colorize.md`, or `shadcn-ui.md` if applicable).
  - *Execute*: Skip `init.md`, `PRODUCT.md` gating, `concept-seed`, and local decision-page servers. Commit a clear scene-derived visual direction immediately, implement all 4 UI states (`Loading`, `Empty`, `Error`, `Success`), run `C:\Users\Luthfi\.gemini\config\skills\antislop-ui\scripts\impeccable.cmd detect --json <changed-files>`, and verify rendered output in a real browser or `impeccable.cmd shot <target>`.
- **Tier 2 — Full System / New-World Track**:
  - *Scope*: Multi-page greenfield apps, full design-system creation (`DESIGN.md` + W3C DTCG tokens), or explicit brand/world redesigns (`init`, `shape`, full `new-work`).
  - *Load & Adapter*: Run `C:\Users\Luthfi\.gemini\config\skills\antislop-ui\scripts\impeccable.cmd context` from the project root and follow [reference/playbook.md](reference/playbook.md). For upstream subagents not installed locally (`impeccable-finish-reviewer`, `impeccable-documenter`, `impeccable-asset-producer`, `impeccable-motion-reviewer`), run their local fallbacks in `reference/degraded/` (`finish-reviewer.md`, `documenter.md`, `asset-producer.md`, `motion-reviewer.md`) and route raster imagery through `/image-craft` (`read_file` visual QC mandatory).

## 2. Non-Negotiable Visual & System Invariants
- **Modes**: Match surface intent — *Persuade*, *Operate*, *Read*, or *Experience* ([reference/mode-persuade.md](reference/mode-persuade.md), [reference/mode-operate.md](reference/mode-operate.md), [reference/mode-read.md](reference/mode-read.md)).
- **UI Optical & UX Laws**: Enforce concentric nested radius $R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$, `tabular-nums`, `text-balance`/`text-pretty`, $\ge 44\text{px}$ hit targets ([reference/optical-interface-craft.md](reference/optical-interface-craft.md)), and Gestalt/UX Laws ([reference/laws-of-ux.md](reference/laws-of-ux.md)).
- **Design Tokens & Icons SSoT**: Enforce 3-Layer Tokens (Primitive -> Semantic -> Component; [reference/token-architecture.md](reference/token-architecture.md), [reference/component-tokens.md](reference/component-tokens.md)), maintain `DESIGN.md` ([reference/design-md-spec.md](reference/design-md-spec.md)), and strict `24x24` `currentColor` icons ([reference/icon-design-system.md](reference/icon-design-system.md)).
- **Anti-Slop Floor**: One Hero One Action, no raw `#000000`/`#FFFFFF`, no nested card-in-card, no unprompted beige-serif or dark-neon-purple defaults ([reference/craft-floor.md](reference/craft-floor.md)).

## References (1-Hop)
`reference/playbook.md`, `reference/design-system-playbook.md`, `reference/craft-floor.md`, `reference/optical-interface-craft.md`, `reference/token-architecture.md`, `reference/design-md-spec.md`, `reference/icon-design-system.md`, `reference/shadcn-ui.md`, `reference/routing.md`, `reference/degraded/finish-reviewer.md`, `reference/degraded/documenter.md`, `reference/degraded/asset-producer.md`, `reference/degraded/motion-reviewer.md`, `reference/degraded/manual-edit-applier.md`.
