---
name: diagram-design
description: "[Unified Technical Diagram & DataViz Hub] Editorial HTML/SVG architecture diagrams, flowcharts, sequence diagrams, ERDs, and precision dataviz without heavy runtime bloat. DO NOT USE for 3D WebGL scenes (use 3d-design)."
---

# Diagram Design (`/diagram-design`) — Unified Diagram & Architecture Hub

Produces publication-grade technical diagrams as self-contained HTML/SVG files with deterministic layouts and zero Mermaid spaghetti.

## Intent-to-Reference Router

| User Need | Reference / Target | Style / Engine |
|---|---|---|
| **Visual Style & Layout Formulas** | [references/visual-formulas.md](references/visual-formulas.md) | Swiss Grid, Blueprint CAD, Exploded Teardown, Dataviz, Dark Keynote |
| **System Architecture / Pipeline / ERD / Sequence** | Standalone HTML + inline SVG | Clean horizontal/vertical lanes, `1px` borders, direct labels |
| **Interactive Data Charts (D3)** | `C:\Users\Luthfi\.gemini\config\archive\skills\d3-visualization\SKILL.md` | On-demand D3.js charts when interactive datasets are required |
| **FigJam Collaborative Diagram** | `figma-generate-diagram` plugin skill | Live FigJam Mermaid-backed diagrams when signed in to Figma |

## Design Guardrails
- **3-Second Hook & Deterministic Flow**: Core payload above the fold; strictly Left-to-Right or Top-to-Bottom reading flow.
- **No Spaghetti Routing**: Use clean modular grids, aligned connectors, and inline direct labels instead of detached corner legends.
