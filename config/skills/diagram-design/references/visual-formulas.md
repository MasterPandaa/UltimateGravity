# Visual Formulas: High-End Graphic & Architectural Styles

Deterministic visual formulas for architecture diagrams, technical reports, and interface visuals without heavy graphic frameworks.

## 1. Swiss Typographic Grid (`swiss-motion`)
- **Palette (Max 4 Values)**: Page `#EAE9E5` (or `#F4F4F0`), Surface `#FFFFFF`, Ink `#111111`, and **ONE** Signal Color (`#E30613` Swiss Red, `#FF5A00` International Orange, or `#1F3FFF` Cobalt Blue). No rainbow gradients or blurry drop shadows.
- **Composition**: Align cards to a 12-column grid, pair extreme scale contrast (`72px` bold metrics next to `11px` uppercase mono labels), and let one protagonist component cross columns in the signal color.

## 2. Technical Blueprint & CAD (`blueprint`)
- **Palette**: Navy `#0A192F` / `#081220`, 20px subtle grid `rgba(56, 189, 248, 0.08)`, hairline vectors `#38BDF8` (`0.75px–1px`), muted annotations `#64748B` / `#94A3B8`.
- **Annotations**: Hairline `1px solid rgba(56, 189, 248, 0.3)` boxes, dimension SLA arrows (`|<--- 250ms SLA --->|`), corner crosshair markers (`+`), and monospaced spec badges.

## 3. Exploded Teardown (`teardown`)
- **Layer Separation**: Stack separated modular planes (`Client/Edge` -> `API Gateway` -> `Domain Core` -> `Storage`), connected by dashed guide wires (`stroke-dasharray: 4, 4`) and numbered callout badges (`1`, `2`, `3`, `4`).

## 4. Precision Dataviz (`dataviz`)
- **Direct Labeling**: Attach metric names and values directly onto bars/lines; ban detached corner legends.
- **Inline Sparklines & Monochromatic Value**: Place compact sparklines beside metrics (`42.8k req/s`) and use single-hue intensity gradations.

## 5. Dark Obsidian Keynote (`dark-keynote`)
- **Surface**: `#08080A` obsidian background, `1px solid rgba(255, 255, 255, 0.08)` borders (`border-radius: 12px`), one subtle directional radial glow behind the focal module, crisp `#FFFFFF` titles and `#94A3B8` descriptions.

## 6. Visual Direction Rules
1. **3-Second Hook**: Put the core architectural payload above the fold—no giant empty cover headers.
2. **One Native Move**: Feature one unmistakable focal graphic flow or exploded mechanism.
3. **Leading the Eye**: Enforce deterministic reading flow (`Left -> Right` or `Top -> Bottom`); forbid tangled feedback loops.
