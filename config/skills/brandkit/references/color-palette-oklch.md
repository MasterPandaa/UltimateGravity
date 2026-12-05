# Color Palette & OKLCH Contrast Craft

Use this reference when crafting brand color systems, semantic tokens, or accessible palettes.

## Palette Discipline
- **60 / 30 / 10 Ratio**: Neutral base canvas (warm ivory `#EAE9E5` or deep obsidian `#0D0E12`), secondary surface, and 1–2 disciplined brand accents.
- **OKLCH Perceptual Uniformity**: Define shades in `oklch(L C H)` so perceived brightness stays consistent across hues.
- **Contrast Floor (WCAG AA/AAA)**: Normal body text >= `4.5:1`, large text & UI borders/icons >= `3.0:1`. Never use pure `#000000` or `#FFFFFF` on large surfaces without intentional contrast control.
- **Anti-Slop Guard**: Reject generic purple-blue startup gradients unless explicitly requested by the brand identity.
- **Deep System Tokens**: Pair with `C:\Users\Luthfi\.gemini\config\skills\antislop-ui\reference\colorize.md` and `token-architecture.md` when exporting 3-layer CSS/W3C DTCG tokens.
