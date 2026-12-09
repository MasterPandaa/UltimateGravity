---
name: brandkit
description: "[Brand Identity, SVG Logos, OKLCH Palettes & Decks] Geometric SVG marks, OKLCH contrast systems, .pptx/Canva decks, and brand moodboards. DO NOT USE for standalone raster photo prompts."
---

# Brandkit (`/brandkit`) — Unified Brand & Visual Identity Hub

Single entry point for geometric SVG logos, perceptual OKLCH color systems, presentation decks, and brand identity boards.

## Intent-to-Reference Router

| User Need | Load Reference (1-Hop) | Execution & Verification Target |
|---|---|---|
| **Logo, Monogram, Favicon** | [references/logo-svg-craft.md](references/logo-svg-craft.md) | Pure geometric SVG + `node` [scripts/svg-logo-audit.js](scripts/svg-logo-audit.js) (`16px` & 1-color gate) |
| **Color Palette & Contrast** | [references/color-palette-oklch.md](references/color-palette-oklch.md) | 60/30/10 OKLCH tokens + WCAG >= 4.5:1 (`antislop-ui/reference/token-architecture.md`) |
| **PPT, Slides, Pitch Deck** | [references/ppt-and-decks.md](references/ppt-and-decks.md) | 16:9 `.pptx` (`/document-edit`) or Canva/HTML deck |
| **Brand Board & Moodboard** | [references/style-archetypes-and-prompts.md](references/style-archetypes-and-prompts.md) | 3x3 / 2x3 identity grid paired with `/image-craft` 7-slot prompts & `read_file` QC |
| **Brand Copy & Taglines** | Use `/antislop-writing` | Humanized microcopy & taglines (zero AI rhetoric) |

## Core Guardrails
- **Scene-First Polarity (Zero Category Reflexes)**: Never pick dark or light mode from industry clichés (e.g., automatic dark-neon for dev/AI tools or beige-serif for editorial). Derive luminance from the physical usage environment and subject materiality, aligning with `antislop-ui/reference/craft-floor.md`.
- **Anti-Slop Standard**: Ban generic purple-blue/cyan neon gradients, buzzword-stuffed image prompts, `lorem ipsum`, and slide text walls.
- **3-Direction Checkpoint & Deterministic Audit**: Present 3 distinct structural directions before expanding a full kit; audit every authored SVG mark with `scripts/svg-logo-audit.js` and every raster board with `/image-craft` `read_file` inspection.
- **UI Code Sync**: Export finalized palettes and typography into `DESIGN.md` and W3C DTCG tokens via `/antislop-ui`.
