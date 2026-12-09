# Color Palette & OKLCH Contrast Craft

Use this reference when crafting brand color systems, semantic tokens, or accessible UI palettes.

## 1. Palette Architecture (60 / 30 / 10 & OKLCH)
- **60 / 30 / 10 Spatial Ratio**:
  - **60% Base Canvas**: Tinted neutral ground (e.g., warm ivory `oklch(0.93 0.01 85)` or deep graphite `oklch(0.17 0.01 260)`—never raw `#FFFFFF` or `#000000`).
  - **30% Secondary Surface & Structure**: Elevated cards, sidebars, and hairline dividers shifted by $\Delta L \approx 0.04\text{--}0.08$ with subtle hue tinting from the world.
  - **10% Committed Accent**: 1 primary action/brand hue (`C = 0.14–0.22`) plus semantic status tokens (`success`, `warning`, `danger`) harmonized to similar perceived chroma.
- **Perceptual Uniformity in `oklch(L C H)`**:
  - Hold Hue (`H`) steady or subtly warm/cool-shifted across a 50–950 ramp while stepping Lightness (`L`) monotonically (`0.97, 0.92, 0.84, 0.72, 0.58, 0.45, 0.34, 0.24, 0.16`) and tapering Chroma (`C`) down at both extreme highlights and deep shadows to avoid sRGB gamut clipping.

## 2. Contrast & Anti-Slop Gates
- **WCAG Contrast Floor**: Body and placeholder text $\ge 4.5:1$ (`|\Delta L| \ge 0.48` rule-of-thumb in OKLCH); large display text ($\ge 24\text{px}$ or $18.66\text{px}$ bold) and interactive borders/icons $\ge 3.0:1$.
- **Tinted Secondary Text**: On colored or dark surfaces, derive muted text from the surface hue (`C = 0.01–0.03`), never dead neutral gray (`#52525B` on `#000000` fails readability).
- **Anti-Slop Guard**: Reject default purple-indigo-cyan startup gradients and beige/terracotta reflexes when unrequested by the brief.
- **3-Layer Token Export**: Export primitives, semantic roles (`--bg-canvas`, `--fg-primary`, `--accent-solid`), and component tokens following `antislop-ui/reference/colorize.md` and `antislop-ui/reference/token-architecture.md`.
