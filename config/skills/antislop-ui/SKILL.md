---
name: antislop-ui
description: "[Frontend Visual Craft, Design System & Tokens] Visual hierarchy, typography, 3-layer design tokens, W3C DTCG, DESIGN.md, shadcn/ui, icon system, and micro-interaction polish for UI. DO NOT USE for backend API logic."
version: 4.10.0
user-invocable: true
argument-hint: "[shape · audit|critique · animate|bolder|colorize|delight|layout|overdrive|quieter|typeset · adapt|clarify|distill · harden|onboard|optimize|polish · init|document|extract|live|generate|foundations] [target]"
license: Apache 2.0
---

# Antislop-UI: Frontend Visual Craft, Tokens & Design System

## Core Rules
- **Modes**: Match surface intent — *Persuade*, *Operate*, *Read*, or *Experience*.
- **Setup & Craft Floor**: Run `scripts/impeccable.cmd context` once per session, read `reference/playbook.md`, `reference/craft-floor.md`, and **UI Optical Laws** (`reference/optical-interface-craft.md`: concentric nested radius $R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$, `tabular-nums`, `text-balance`/`text-pretty`, 44px hit targets) before any UI edit.
- **Design Tokens & System SSoT**: Enforce 3-Layer Tokens (Primitive -> Semantic -> Component; `reference/token-architecture.md`, `reference/component-tokens.md`), maintain `DESIGN.md` (`reference/design-md-spec.md`), and standardize Icon Design System (`reference/icon-design-system.md`: strict 24x24 viewBox, currentColor, 3-state variants).
- **Anti-Slop UI & UX Alignment**: Enforce `anti-slop` UI gates (One Hero One Action, no `#000000`/`#FFFFFF`, no box-in-a-box, 9-Pass UI Refactoring) and Gestalt/Visual Laws (`reference/laws-of-ux.md`).
- **Command Routing**: Read `reference/playbook.md` or `reference/routing.md` for all v4.10.0 commands (`shape`, `audit`, `animate`, `polish`, `foundations`, etc.).

## References (1-Hop)
`reference/playbook.md`, `reference/design-system-playbook.md`, `reference/craft-floor.md`, `reference/optical-interface-craft.md`, `reference/token-architecture.md`, `reference/design-md-spec.md`, `reference/icon-design-system.md`, `reference/shadcn-ui.md`, `reference/routing.md`, `reference/degraded/asset-producer.md`, `reference/degraded/manual-edit-applier.md` + domain references in `reference/`.
