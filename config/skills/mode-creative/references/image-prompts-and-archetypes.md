# Image Prompt Recipes, 5-Point Visual QC & Material Archetypes

## Table of Contents
1. Image Prompt Recipes & 5-Point Visual QC Rubric
2. Step 1: Generate clean base composition
3. Step 2: Inspect via read_file, then apply surgical delta edit referencing -i
4. Mode-Creative Material Archetypes & Physical-Spec Board Prompts

## Image Prompt Recipes & 5-Point Visual QC Rubric

Load this reference when authoring prompts for `image-generator` or `gemini-api image`, or when diagnosing defects in a generated visual asset.

---

### 1. Aspect-Ratio & Slot Geometry Matrix

| Target UI / Brand Surface | Aspect Ratio | Recommended Size | Composition Rule |
|---|---|---|---|
| Desktop Hero / Pitch Slide | `16:9` | `2K` (`--image-size 2K`) | Keep 40-50% calm negative space on one side if HTML headline overlays the image |
| Ultrawide Section Banner | `21:9` | `2K` | Strong horizontal horizon or off-center focal subject; avoid tall vertical subjects |
| Product Card / Editorial Split | `4:3` or `4:5` | `1K` or `2K` | Single focal object filling 55-70% of frame with generous breathing margin |
| Avatar / App Icon / Bento Tile | `1:1` | `1K` | Centered geometric silhouette; high figure-ground separation readable at `64px` |
| Mobile Story / Vertical Onboarding | `9:16` | `2K` | Keep top 15% and bottom 25% low-detail for status bar and bottom CTA controls |

---

### 2. Production Prompt Templates (Zero-Buzzword Physical Specs)

#### A. Web Hero Photograph (With HTML Copy Safe-Zone)
```text
Editorial studio photograph of [CONCRETE SUBJECT & MATERIAL], positioned in the right third of the frame on a [SURFACE MATERIAL] tabletop. Shot at 85mm f/4, slight 15-degree elevated angle, crisp focus across the product front edge with gentle background falloff. Left 45% of frame holds calm, uncluttered [COLOR ANCHOR] negative space reserved for headline overlay. Soft diffused side-key lighting from camera-left casting a grounded warm contact shadow; subtle neutral fill light. Palette anchored in [BASE COLOR], [SECONDARY SURFACE], and one [ACCENT COLOR] detail. Exclude text, watermarks, floating holographic UI, lens flares, and neon rim glow.
```

#### B. UI Empty-State / Onboarding Spot Illustration
```text
Clean editorial spot illustration of [SINGLE METAPHORICAL OBJECT, e.g., an open brass compass resting beside a folded topographic map], centered on a solid flat [EXACT HEX OR COLOR NAME, e.g., warm ivory #EAE9E5] background for seamless page blending. Crisp geometric forms, fine ink linework with subtle risograph grain shading, limited 3-color palette ([NEUTRAL INK], [MUTED SECONDARY], [SINGLE BRAND ACCENT]). Balanced generous whitespace around outer 20% border. Exclude drop-shadow boxes, gradients bleeding into frame edges, illegible micro-labels, and generic cartoon clip-art characters.
```

#### C. Seamless Background Plate / Material Texture
```text
Top-down orthographic macro capture of [MATERIAL, e.g., brushed architectural concrete / fine woven linen / anodized slate metal], uniform even studio illumination without vignette or hot spots, low-contrast micro-texture suitable for subtle web section background at 10-20% opacity. Monochromatic [HUE/VALUE] tonal range. Exclude text, borders, perspective distortion, watermarks, and dramatic spotlight falloff.
```

#### D. Iterative Image-to-Image Refinement (`gemini-api image -i`)
```bash
## Step 1: Generate clean base composition
gemini-api image "<7-slot base prompt>" --aspect-ratio 16:9 --image-size 2K --out ./hero-v1.png

## Step 2: Inspect via read_file, then apply surgical delta edit referencing -i
gemini-api image "Keep exact object geometry and camera angle; replace background clutter on the left side with a clean matte warm-stone wall and soften harsh specular highlight on top edge" -i ./hero-v1.png --out ./hero-v2.png
```

---

### 3. 5-Point Visual QC & Defect Remediation Table

Run these 5 checks via `read_file` on every generated file before delivery:

| Defect Observed in `read_file` | Root Cause in Prompt | Deterministic Fix |
|---|---|---|
| **Garbled / misspelled text or fake UI gibberish** | Asking the raster model to render dense paragraphs, charts, or UI chrome | Strip all text > 5 words (`Exclude all text and labels`); render clean visual plate and overlay real HTML/SVG typography |
| **Generic AI look (purple/cyan neon, plastic skin, glowing halos)** | Vague quality adjectives (`futuristic, modern, premium, 8k`) triggered training-average priors | Delete abstract adjectives; name real camera lens, physical materials (cotton, brass, travertine), and natural light direction |
| **Headline unreadable over hero image** | High-frequency detail across 100% of canvas | Re-prompt with explicit spatial reservation (`Left 45% calm low-contrast negative space`) or place image in split grid instead of full-bleed overlay |
| **Background mismatch / harsh rectangular seam in UI** | Prompted `"transparent background"` (often yields baked checkerboard) or mismatched gray | Match exact solid surface hex/color in prompt, or derive a clean alpha matte via FFmpeg/canvas keying—never mask organic subjects with a lazy CSS circle/radial gradient |
| **Cluttered focal hierarchy ("everything is loud")** | Multiple competing metaphors or >3 saturated colors in one frame | Reduce to 1 primary focal object + max 1 supporting prop, and lock palette to 60/30/10 neutral-to-accent ratio |

---

## Mode-Creative Material Archetypes & Physical-Spec Board Prompts

Use this reference when establishing brand art direction or composing multi-panel brand identity boards with `/mode-creative` (`image-generator` or `gemini-api image`).

---

### 1. Scene-First Value Polarity (Synchronized with `antislop-ui`)
Never pick dark mode or light mode by product category reflex (no automatic near-black + neon-cyan/purple for developer/AI tools, and no automatic beige + serif for editorial apps).
1. **Write one physical usage sentence first**: *Who uses this, in what physical room or outdoor environment, under what ambient lighting, and for how long?*
2. **Let the scene dictate luminance**:
   - Bright daylight, long-form reading, print/document parity, or field visibility -> **Light-dominant ground** (tinted warm paper, stone, chalk, or cool aluminum—never raw `#FFFFFF`).
   - Dim studio/control room, cinema/media playback, OLED night cockpit, or high-density telemetry -> **Dark-dominant ground** (deep charcoal, obsidian slate, ink-tinted umber—never raw `#000000`).

---

### 2. Environment-Grounded Material Archetypes (Polarity-Agnostic)
Each archetype below adapts to *either* light or dark polarity based on Step 1, anchoring color and typography in real physical materials rather than AI clichés:

#### A. Precision Industrial Instrument ( Braun / Dieter Rams / Metrology )
- **Material cues**: Matte anodized aluminum, bead-blasted polycarbonate, recessed mechanical detents, razor hairline rules, tabular numerals.
- **Palette logic**: 85% neutral chassis gray/chalk or graphite + one functional signal hue (international orange, cadmium yellow, or oxide green) reserved strictly for active state/CTA.

#### B. Tactile Editorial Print & Archival Ink
- **Material cues**: Uncoated cotton rag stock, letterpress ink bite, asymmetric Swiss column grids, crisp hairline rules, generous outer margins.
- **Palette logic**: Warm mineral paper or deep archival ink ground paired with burnt sienna, Prussian blue, or forest pigment accents.

#### C. Architectural Stone, Timber & Daylight
- **Material cues**: Honed travertine, brushed oak, linen weave, soft architectural cast shadows, calm geometric planes.
- **Palette logic**: Mineral earth neutrals (limestone, clay, espresso, moss) with high-contrast charcoal/ivory typography.

#### D. High-Chroma Swiss Signal & Wayfinding
- **Material cues**: Airport/transit signage clarity, bold grotesk geometry, committed color fields owning 30-50% of the canvas, zero decorative gradients.
- **Palette logic**: Bold solid color blocks (cobalt, vermilion, emerald, or ochre) paired with stark off-black and warm white.

#### E. Scientific & Cartographic Blueprint
- **Material cues**: Topographic contour lines, coordinate ticks, monospaced measurement callouts, technical cross-sections, vector precision.
- **Palette logic**: Blueprint slate, vellum cream, or deep marine ground with crisp ink hairlines and 1-2 semantic data hues.

---

### 3. Identity Board Grid Layouts

#### 3x3 Full Identity System (9-Tile Presentation Sheet)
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

### 4. Physical-Spec Brand Board Prompt Template (Zero Buzzword Slop)
Pair with `/mode-creative` (`image-craft/SKILL.md`). Never use empty filler adjectives (`premium, cinematic, futuristic, ultra-detailed, 8k`). Always inspect the output via `read_file` after generation:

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
