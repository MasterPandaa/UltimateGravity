# Brandkit Material Archetypes & Physical-Spec Board Prompts

Use this reference when establishing brand art direction or composing multi-panel brand identity boards with `/image-craft` (`image-generator` or `gemini-api image`).

---

## 1. Scene-First Value Polarity (Synchronized with `antislop-ui`)
Never pick dark mode or light mode by product category reflex (no automatic near-black + neon-cyan/purple for developer/AI tools, and no automatic beige + serif for editorial apps).
1. **Write one physical usage sentence first**: *Who uses this, in what physical room or outdoor environment, under what ambient lighting, and for how long?*
2. **Let the scene dictate luminance**:
   - Bright daylight, long-form reading, print/document parity, or field visibility -> **Light-dominant ground** (tinted warm paper, stone, chalk, or cool aluminum—never raw `#FFFFFF`).
   - Dim studio/control room, cinema/media playback, OLED night cockpit, or high-density telemetry -> **Dark-dominant ground** (deep charcoal, obsidian slate, ink-tinted umber—never raw `#000000`).

---

## 2. Environment-Grounded Material Archetypes (Polarity-Agnostic)
Each archetype below adapts to *either* light or dark polarity based on Step 1, anchoring color and typography in real physical materials rather than AI clichés:

### A. Precision Industrial Instrument ( Braun / Dieter Rams / Metrology )
- **Material cues**: Matte anodized aluminum, bead-blasted polycarbonate, recessed mechanical detents, razor hairline rules, tabular numerals.
- **Palette logic**: 85% neutral chassis gray/chalk or graphite + one functional signal hue (international orange, cadmium yellow, or oxide green) reserved strictly for active state/CTA.

### B. Tactile Editorial Print & Archival Ink
- **Material cues**: Uncoated cotton rag stock, letterpress ink bite, asymmetric Swiss column grids, crisp hairline rules, generous outer margins.
- **Palette logic**: Warm mineral paper or deep archival ink ground paired with burnt sienna, Prussian blue, or forest pigment accents.

### C. Architectural Stone, Timber & Daylight
- **Material cues**: Honed travertine, brushed oak, linen weave, soft architectural cast shadows, calm geometric planes.
- **Palette logic**: Mineral earth neutrals (limestone, clay, espresso, moss) with high-contrast charcoal/ivory typography.

### D. High-Chroma Swiss Signal & Wayfinding
- **Material cues**: Airport/transit signage clarity, bold grotesk geometry, committed color fields owning 30-50% of the canvas, zero decorative gradients.
- **Palette logic**: Bold solid color blocks (cobalt, vermilion, emerald, or ochre) paired with stark off-black and warm white.

### E. Scientific & Cartographic Blueprint
- **Material cues**: Topographic contour lines, coordinate ticks, monospaced measurement callouts, technical cross-sections, vector precision.
- **Palette logic**: Blueprint slate, vellum cream, or deep marine ground with crisp ink hairlines and 1-2 semantic data hues.

---

## 3. Identity Board Grid Layouts

### 3x3 Full Identity System (9-Tile Presentation Sheet)
1. **Primary Lockup**: Geometric SVG mark + wordmark with generous negative space.
2. **Construction Grid**: Modular geometry ratios and counterform clearance.
3. **Core Product Surface**: Realistic cropped UI viewport (zero fake gibberish chrome).
4. **Brand Thesis**: Single 3-5 word positioning statement in display typography.
5. **OKLCH Color Swatches**: 60/30/10 surface-to-accent blocks with clean contrast pairing.
6. **Type Hierarchy**: Display + UI body + tabular numeric specimen.
7. **Tactile Artifact**: Embossed card, hardware badge, woven label, or packaging detail.
8. **Art-Directed Photography**: Physical scene matching the brand's lighting register.
9. **Component Micro-Detail**: Tactile button, token chip, or icon set row.

*(Use a **2x3 Compact Sheet**—tiles 1, 3, 5, 6, 7, 8—when presenting rapid early-stage options.)*

---

## 4. Physical-Spec Brand Board Prompt Template (Zero Buzzword Slop)
Pair with `/image-craft` (`image-craft/SKILL.md`). Never use empty filler adjectives (`premium, cinematic, futuristic, ultra-detailed, 8k`). Always inspect the output via `read_file` after generation:

```text
Top-down orthographic flat-lay design presentation board arranged in a strict [3x3 | 2x3] modular grid with crisp 16px uniform gutters on a matte [GROUND COLOR & HEX, e.g., warm stone #E8E6E1 | deep graphite #121417] canvas.

Brand context: "[EXACT BRAND NAME]" — [1-sentence concrete product function].
Material & lighting register: [Chosen Material Archetype from §2], illuminated by soft even studio overhead light with subtle paper/material contact shadows and zero lens flare.
Color anchors (strictly enforced across all tiles): 60% [BASE SURFACE], 30% [SECONDARY SURFACE], 10% [SINGLE ACCENT HUE].

Tile contents (left-to-right, top-to-bottom):
1. Centered minimal geometric mark paired with exact wordmark "[EXACT BRAND NAME]" in clean [FONT CLASS, e.g., neo-grotesk sans].
2. Monochrome vector construction lines showing simple modular circle/grid geometry.
3. Clean minimal product interface card showing clear visual hierarchy and zero dense body paragraphs.
4. Bold typographic tile displaying only the exact words "[3-4 WORD TAGLINE]".
5. Three solid rectangular color swatch cards showing the 60/30/10 palette without neon gradients.
6. Tactile physical mockup ([e.g., debossed cotton card / anodized metal tag / woven badge]) carrying only the geometric symbol.

Hard exclusions: exclude gibberish micro-text, fake lorem ipsum paragraphs, purple-blue or cyan neon glow, holographic floating screens, watermarks, 3D perspective tilt across the outer grid, and copied real-world trademarks.
```
