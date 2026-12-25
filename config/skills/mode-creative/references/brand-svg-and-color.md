# Brand Vector Craft: SVG Logos, Living Mascots & OKLCH Color Systems

## Geometric SVG Logo & Mark Craft

Use this reference when designing logos, monograms, symbols, favicons, or app icons.

### 1. Non-Negotiable Mark Principles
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
- **Optical Corrections** (*from `kaankiziltug/logo-design-skill`*): Apply optical overshoot on circular/pointed vertices past the baseline, subtle bone-effect thinning at bar junctions, horizontal stroke thinning, optical centering (over mathematical bounding-box center), and slight stroke thinning on reversed white-on-black exports to counteract irradiation.
- **Form & Edge-Case Verification**: Validate every mark with a squint/blur silhouette check, horizontal mirror flip (proportion check), `90°`/`180°` rotation and fresh-eyes scan for unintended letters/offensive/hazard readings, and greyscale value-separation check (never rely on hue alone).

### 2. Clean Geometric SVG Baseline (`100x100` Modular Mark)
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" role="img" aria-label="Brand mark">
  <!-- Outer structural frame with intentional negative-space aperture -->
  <path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"
    d="M16 16H84V84H16V16ZM32 32V68H52L68 52V32H32Z" />
  <!-- Single high-contrast geometric accent node -->
  <rect x="56" y="56" width="12" height="12" fill="currentColor" />
</svg>
```

### 3. Mandatory Verification Gate (`svg-logo-audit.js` + `16px` Preview)
1. Run the deterministic SVG geometry and `16px` legibility auditor on every generated `.svg`:
   ```powershell
   node C:\Users\Luthfi\.gemini\config\skills\mode-creative\scripts\svg-logo-audit.js <path-to-logo.svg>
   ```
2. Resolve all `[ERROR]` and `[WARN]` findings (missing `viewBox`, thin strokes, excessive path count, noisy floating decimals, or live `<text>` tags).
3. Render a multi-scale HTML/SVG proof strip showing the mark side-by-side at `16px`, `32px`, `64px`, and `160px` on both light and dark surfaces before handoff.

---

## Color Palette & OKLCH Contrast Craft

Use this reference when crafting brand color systems, semantic tokens, or accessible UI palettes.

### 1. Palette Architecture (60 / 30 / 10 & OKLCH)
- **60 / 30 / 10 Spatial Ratio**:
  - **60% Base Canvas**: Tinted neutral ground (e.g., warm ivory `oklch(0.93 0.01 85)` or deep graphite `oklch(0.17 0.01 260)`—never raw `#FFFFFF` or `#000000`).
  - **30% Secondary Surface & Structure**: Elevated cards, sidebars, and hairline dividers shifted by $\Delta L \approx 0.04\text{--}0.08$ with subtle hue tinting from the world.
  - **10% Committed Accent**: 1 primary action/brand hue (`C = 0.14–0.22`) plus semantic status tokens (`success`, `warning`, `danger`) harmonized to similar perceived chroma.
- **Perceptual Uniformity in `oklch(L C H)`**:
  - Hold Hue (`H`) steady or subtly warm/cool-shifted across a 50–950 ramp while stepping Lightness (`L`) monotonically (`0.97, 0.92, 0.84, 0.72, 0.58, 0.45, 0.34, 0.24, 0.16`) and tapering Chroma (`C`) down at both extreme highlights and deep shadows to avoid sRGB gamut clipping.

### 2. Contrast & Anti-Slop Gates
- **WCAG Contrast Floor**: Body and placeholder text $\ge 4.5:1$ (`|\Delta L| \ge 0.48` rule-of-thumb in OKLCH); large display text ($\ge 24\text{px}$ or $18.66\text{px}$ bold) and interactive borders/icons $\ge 3.0:1$.
- **Tinted Secondary Text**: On colored or dark surfaces, derive muted text from the surface hue (`C = 0.01–0.03`), never dead neutral gray (`#52525B` on `#000000` fails readability).
- **Anti-Slop Guard**: Reject default purple-indigo-cyan startup gradients and beige/terracotta reflexes when unrequested by the brief.
- **3-Layer Token Export**: Export primitives, semantic roles (`--bg-canvas`, `--fg-primary`, `--accent-solid`), and component tokens following `antislop-ui/reference/colorize.md` and `antislop-ui/reference/token-architecture.md`.

---

## Living SVG Mascots & Character Motion

Use this reference for breathing characters, blinking eyes, mascot idle loops, and expressive vector animations across Web, React Native, or SwiftUI.

### Core Principles
- **Mathematical Loops**: Drive idle breathing, pupil gliding, blinks, and swaying with pure sine/phase math or CSS/Reanimated keyframes—zero heavy video files needed.
- **Pivot Correctness**: Always set `transform-box: fill-box; transform-origin: center;` (or exact joint coordinates) on SVG `<g>` limbs.
- **8GB RAM Safe**: Pure DOM/SVG or Reanimated vector math uses negligible RAM/CPU compared to raster frame sequences.

---

## Lottie Animation: Programmatic Lightweight Vector Motion

Guides the generation and integration of lightweight Lottie animations (`.json` or `.lottie`) for modern web applications. Provides 60fps vector motion with tiny file sizes (<50KB), zero pixelation at any resolution, and controllable playback states (hover, click, loop, play-once).

### 1. Web Integration Standard

Use `lottie-react` or `@dotlottie/react-player` in Next.js/React applications:

```tsx
import Lottie from 'lottie-react';
import successAnimation from '@/assets/lottie/success.json';

export function SuccessBadge() {
  return (
    <div className="w-16 h-16">
      <Lottie 
        animationData={successAnimation} 
        loop={false}
        autoplay={true}
      />
    </div>
  );
}
```

### 2. Interactive Control Patterns

- **Hover to Play**: Start animation on `onMouseEnter`, pause/reverse on `onMouseLeave`.
- **Trigger on Viewport Entry**: Play animation only once when element scrolls into view via Intersection Observer.
- **Dynamic Color Injection**: Override Lottie shape colors programmatically via CSS variables or layer property path targeting.

### 3. Optimization Checklist

- [ ] File size is strictly under 100KB (prefer <40KB for icons).
- [ ] No embedded raster PNG/JPEG images inside the Lottie JSON; pure vector shapes and strokes only.
- [ ] Render set to SVG (`renderer: 'svg'`) for sharp rendering on Retina/HiDPI screens.
- [ ] Clean up player instances on unmount to prevent animation loop memory leaks.
