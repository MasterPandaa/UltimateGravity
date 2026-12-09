# Geometric SVG Logo & Mark Craft

Use this reference when designing logos, monograms, symbols, favicons, or app icons.

## 1. Non-Negotiable Mark Principles
- **Identifier, Not Illustration**: A mark must read instantaneously at `16x16` favicon scale, in 1-color solid monochrome (`#111111` on light, `#F4F4F0` on dark), and at billboard scale.
- **3-Direction Structural Checkpoint**: Before building a full brand kit, propose 3 distinct structural concepts chosen from:
  1. *Monogram + Category Cut* (initial fused with one structural cut or negative-space aperture).
  2. *Action / State Geometry* (core product verb distilled into 2-4 interlocking geometric primitives).
  3. *Negative-Space Counterform* (meaning carried by the enclosed void between two bold outer shapes).
- **Grid & Coordinate Discipline**:
  - Author marks on a square `viewBox="0 0 24 24"` (UI icons/favicons) or `viewBox="0 0 100 100"` (brand marks) using integer or `.5` coordinates.
  - Keep total vector primitives $\le 8$ (hard warning ceiling: `14`). Marks requiring $>14$ paths collapse into visual noise at `16px`.
  - Maintain minimum stroke weight $\ge \text{viewBox} / 16$ (`>= 1.5` on `24x24`, `>= 6.25` on `100x100`) and optical gap clearance equal to at least `1x` stroke width so counterforms never plug at small sizes.
  - Convert all logotype characters to outlined `<path>` geometry (never ship live `<text>` tags dependent on system fonts) and ban embedded raster `<image>` or `data:image/*` payloads.

## 2. Clean Geometric SVG Baseline (`100x100` Modular Mark)
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" role="img" aria-label="Brand mark">
  <!-- Outer structural frame with intentional negative-space aperture -->
  <path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"
    d="M16 16H84V84H16V16ZM32 32V68H52L68 52V32H32Z" />
  <!-- Single high-contrast geometric accent node -->
  <rect x="56" y="56" width="12" height="12" fill="currentColor" />
</svg>
```

## 3. Mandatory Verification Gate (`svg-logo-audit.js` + `16px` Preview)
1. Run the deterministic SVG geometry and `16px` legibility auditor on every generated `.svg`:
   ```powershell
   node C:\Users\Luthfi\.gemini\config\skills\brandkit\scripts\svg-logo-audit.js <path-to-logo.svg>
   ```
2. Resolve all `[ERROR]` and `[WARN]` findings (missing `viewBox`, thin strokes, excessive path count, noisy floating decimals, or live `<text>` tags).
3. Render a multi-scale HTML/SVG proof strip showing the mark side-by-side at `16px`, `32px`, `64px`, and `160px` on both light and dark surfaces before handoff.
