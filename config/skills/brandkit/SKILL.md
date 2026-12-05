---
name: brandkit
description: "[Unified Brand, Logo, Palette & Deck Hub] Create logos, OKLCH color palettes, presentation decks (.pptx/Canva), brand boards, and visual copy. DO NOT USE for interactive WebGL 3D (use 3d-design) or video/GSAP animations (use motion-design)."
---

# Brandkit (`/brandkit`) — Unified Brand & Visual Identity Hub

One intuitive entry point for logos, color systems, presentation decks, brand boards, and visual copy—loading deep references on demand.

## Intent-to-Reference Router

| User Need | Load Reference (1-Hop) | Execution Target |
|---|---|---|
| **Logo, Monogram, Favicon** | [references/logo-svg-craft.md](references/logo-svg-craft.md) | Pure geometric SVG + 16px stress test (`logo-design` scripts) |
| **Color Palette & Contrast** | [references/color-palette-oklch.md](references/color-palette-oklch.md) | 60/30/10 OKLCH system + WCAG >= 4.5:1 (`antislop-ui`) |
| **PPT, Slides, Pitch Deck** | [references/ppt-and-decks.md](references/ppt-and-decks.md) | 16:9 `.pptx` (`/document-edit` / `ppt-master`) or Canva/HTML deck |
| **Brand Board & Moodboard** | [references/style-archetypes-and-prompts.md](references/style-archetypes-and-prompts.md) | 3x3 / 2x3 presentation grid via `image-generator` |
| **Brand Copy & Taglines** | Use `/antislop-writing` | Humanized microcopy & taglines (zero AI tropes) |

## Core Guardrails
- **Anti-Slop Standard**: No generic purple-blue startup gradients, no lorem ipsum, no text walls on slides.
- **3-Direction Checkpoint**: Present 3 distinct visual or logo concepts before generating full multi-asset kits.
- **UI Code Sync**: Export finalized colors and typography into `DESIGN.md` / W3C DTCG tokens via `/antislop-ui`.
