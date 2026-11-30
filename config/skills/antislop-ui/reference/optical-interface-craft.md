# Optical Interface Craft & Micro-Design Invariants

> **Pattern Origin**: Absorbed from `affaan-m/ECC` (`make-interfaces-feel-better`, §8 External Proposal Protocol).

This specification establishes deterministic optical engineering rules to eliminate subtle visual bugs, concentric radius clashes, and typography jitter in AI-generated user interfaces.

---

## 1. Concentric Nested Radius Formula

When placing rounded child elements (buttons, avatars, inner cards) inside a rounded parent container:
Setting identical border-radii produces an optical clash where inner corners appear bloated or disjointed.

### The Mathematical Invariant:
$$R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$$

```
┌──────────────────────────────────────────────┐  R_outer = 16px
│  padding = 12px                              │
│   ┌──────────────────────────────────────┐   │  R_inner = max(0, 16 - 12) = 4px
│   │ Child Element / Action Button        │   │
│   └──────────────────────────────────────┘   │
└──────────────────────────────────────────────┘
```

* **Tailwind Rule of Thumb**:
  - Outer `rounded-2xl` (16px) with `p-3` (12px) $\implies$ Inner `rounded` (4px).
  - Outer `rounded-xl` (12px) with `p-4` (16px) $\implies$ Inner `rounded-none` (0px).
  - If padding $\ge R_{\text{outer}}$, inner radius must be `0px` to maintain concentric alignment.

---

## 2. Tabular Numerals (Anti-Layout Jitter)

Variable-width digits cause dynamic numbers (prices, stock balances, timers, countdowns, metric dashboards) to jitter horizontally as values change.

### Mandatory Invariant:
* Apply `tabular-nums` (CSS: `font-variant-numeric: tabular-nums`) to all dynamic numbers, counters, timestamps, currency values, and table cells.
* In Tailwind CSS: `font-mono tabular-nums` or `tabular-nums`.

---

## 3. Typographic Orphan & Rag Prevention

AI-generated interfaces frequently produce awkward single-word line wraps ("orphans") on card titles and modal headings.

### Mandatory Invariant:
* **Headings (`h1`–`h4`)**: Always declare `text-wrap: balance` (Tailwind: `text-balance`).
* **Short Body Descriptions**: Declare `text-wrap: pretty` (Tailwind: `text-pretty`) to optimize line breaks and eliminate hanging words.

---

## 4. Optical Alignment & Hit Target Geometry

1. **Icon Optical Alignment**: When pairing an icon with text in a flex container, font baselines and glyph centers rarely match. Use `items-center` and apply a micro optical offset (`-translate-y-[0.5px]` or `self-center`) if optical asymmetry is observed.
2. **Minimum Touch Targets**: All interactive elements must maintain an effective hit area of at least $44 \times 44\text{px}$ on mobile/touch interfaces (using invisible padding or `-m-2 p-2` hit area expansion if the visible target is smaller).
