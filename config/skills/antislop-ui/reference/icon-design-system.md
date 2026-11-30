# AI Icon Design System & SVG Consistency Rubric

> **Pattern Origin**: Absorbed from `kubai087/kubai-icons` (§8 External Proposal Protocol).

This specification establishes strict geometric constraints and variant standards for AI agents generating custom SVG icons, ensuring seamless aesthetic parity with established design systems (Lucide, Radix, Heroicons).

---

## 1. Geometric Foundations & Bounding Grid

When authoring or refactoring inline SVG icons or component glyphs:

```
┌─────────────────────────────────┐
│ 0,0                      24,0   │
│   ┌─────────────────────────┐   │
│   │ 2px Inner Safe Zone     │   │
│   │                         │   │
│   │   Target Glyph Bounds   │   │
│   │   (Max 20x20 active)    │   │
│   │                         │   │
│   │                         │   │
│   └─────────────────────────┘   │
│ 0,24                     24,24  │
└─────────────────────────────────┘
```

1. **Strict 24x24 ViewBox**: Always define `viewBox="0 0 24 24"`. Never use arbitrary canvas sizes (e.g., `0 0 100 100` or `0 0 512 512`) for UI icons.
2. **2px Safe Margin**: Keep primary geometric paths within the $20\times 20$ inner rectangle ($x \in [2, 22], y \in [2, 22]$) to prevent clipping during transforms or hover scaling.
3. **Consistent Stroke Weight**: Standardize on `stroke-width="2"` (or `1.5` for high-density interfaces). Never mix multiple stroke widths within a single icon set.
4. **Cap & Join Symmetry**: Enforce `stroke-linecap="round"` and `stroke-linejoin="round"` across all path elements for optical softness.

---

## 2. Tokenized Coloring & Inheritance

* **Zero Hardcoded Hex Codes**: Never write `fill="#4F46E5"` or `stroke="#111827"` inside the SVG.
* **CurrentColor Standard**: Always write `stroke="currentColor"` and `fill="none"`. This allows the icon to seamlessly inherit text colors, hover transitions, and dark-mode tokens via Tailwind classes (`text-foreground`, `text-primary`, `text-muted-foreground`).
* **Subtle Multi-Tone Gradients**: If dual-tone styling is requested, use semantic CSS variables with opacity layers (`currentColor` with `stroke-opacity="0.3"` for secondary background planes).

---

## 3. The 3 State Variants

Every production UI icon component must support three visual states without breaking its visual rhythm:

```mermaid
flowchart LR
    Default["1. Default State<br/>(Clean base glyph)"]
    --> Badged["2. Badged State<br/>(Top-right quadrant status)"]
    --> Slashed["3. Slashed / Off State<br/>(45-degree diagonal mask)"]

    style Default fill:#1e293b,stroke:#38bdf8,color:#fff
    style Badged fill:#1e293b,stroke:#22c55e,color:#fff
    style Slashed fill:#1e293b,stroke:#eab308,color:#fff
```

### A. Default State
The clean, unadorned semantic glyph representing the feature or entity.

### B. Badged State (Notification / Status Active)
* Positioned in the upper-right corner ($x \in [18, 22], y \in [2, 6]$).
* Rendered as an atomic dot `<circle cx="19" cy="5" r="3" fill="currentColor" />` or status badge with a $1.5\text{px}$ cutout mask so the badge does not collide with the underlying glyph paths.

### C. Slashed / Disabled State
* Represents muted, disabled, or toggled-off states (e.g., `mic-off`, `eye-off`, `bell-off`).
* Cut with a clean 45-degree diagonal line from $(x: 3, y: 3)$ to $(x: 21, y: 21)$.
* A $1.5\text{px}$ clear space mask separates the slash line from the underlying glyph geometry to ensure legibility.

---

## 4. Reactive Micro-Motion Standards

When animating icons on user interaction:
* **Hover Scaling**: Apply subtle easing via Tailwind utility wrappers: `group-hover:scale-110 transition-transform duration-200 ease-out`.
* **State Morphing**: For toggleable icons (e.g., bookmark active/inactive), animate `stroke-dashoffset` or scale rather than abruptly replacing DOM elements.
* **Reduced Motion Fallback**: Always respect accessibility preferences via `@media (prefers-reduced-motion: reduce)` / `motion-reduce:transform-none`.
