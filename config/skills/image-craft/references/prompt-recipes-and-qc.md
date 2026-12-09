# Image Prompt Recipes & 5-Point Visual QC Rubric

Load this reference when authoring prompts for `image-generator` or `gemini-api image`, or when diagnosing defects in a generated visual asset.

---

## 1. Aspect-Ratio & Slot Geometry Matrix

| Target UI / Brand Surface | Aspect Ratio | Recommended Size | Composition Rule |
|---|---|---|---|
| Desktop Hero / Pitch Slide | `16:9` | `2K` (`--image-size 2K`) | Keep 40-50% calm negative space on one side if HTML headline overlays the image |
| Ultrawide Section Banner | `21:9` | `2K` | Strong horizontal horizon or off-center focal subject; avoid tall vertical subjects |
| Product Card / Editorial Split | `4:3` or `4:5` | `1K` or `2K` | Single focal object filling 55-70% of frame with generous breathing margin |
| Avatar / App Icon / Bento Tile | `1:1` | `1K` | Centered geometric silhouette; high figure-ground separation readable at `64px` |
| Mobile Story / Vertical Onboarding | `9:16` | `2K` | Keep top 15% and bottom 25% low-detail for status bar and bottom CTA controls |

---

## 2. Production Prompt Templates (Zero-Buzzword Physical Specs)

### A. Web Hero Photograph (With HTML Copy Safe-Zone)
```text
Editorial studio photograph of [CONCRETE SUBJECT & MATERIAL], positioned in the right third of the frame on a [SURFACE MATERIAL] tabletop. Shot at 85mm f/4, slight 15-degree elevated angle, crisp focus across the product front edge with gentle background falloff. Left 45% of frame holds calm, uncluttered [COLOR ANCHOR] negative space reserved for headline overlay. Soft diffused side-key lighting from camera-left casting a grounded warm contact shadow; subtle neutral fill light. Palette anchored in [BASE COLOR], [SECONDARY SURFACE], and one [ACCENT COLOR] detail. Exclude text, watermarks, floating holographic UI, lens flares, and neon rim glow.
```

### B. UI Empty-State / Onboarding Spot Illustration
```text
Clean editorial spot illustration of [SINGLE METAPHORICAL OBJECT, e.g., an open brass compass resting beside a folded topographic map], centered on a solid flat [EXACT HEX OR COLOR NAME, e.g., warm ivory #EAE9E5] background for seamless page blending. Crisp geometric forms, fine ink linework with subtle risograph grain shading, limited 3-color palette ([NEUTRAL INK], [MUTED SECONDARY], [SINGLE BRAND ACCENT]). Balanced generous whitespace around outer 20% border. Exclude drop-shadow boxes, gradients bleeding into frame edges, illegible micro-labels, and generic cartoon clip-art characters.
```

### C. Seamless Background Plate / Material Texture
```text
Top-down orthographic macro capture of [MATERIAL, e.g., brushed architectural concrete / fine woven linen / anodized slate metal], uniform even studio illumination without vignette or hot spots, low-contrast micro-texture suitable for subtle web section background at 10-20% opacity. Monochromatic [HUE/VALUE] tonal range. Exclude text, borders, perspective distortion, watermarks, and dramatic spotlight falloff.
```

### D. Iterative Image-to-Image Refinement (`gemini-api image -i`)
```bash
# Step 1: Generate clean base composition
gemini-api image "<7-slot base prompt>" --aspect-ratio 16:9 --image-size 2K --out ./hero-v1.png

# Step 2: Inspect via read_file, then apply surgical delta edit referencing -i
gemini-api image "Keep exact object geometry and camera angle; replace background clutter on the left side with a clean matte warm-stone wall and soften harsh specular highlight on top edge" -i ./hero-v1.png --out ./hero-v2.png
```

---

## 3. 5-Point Visual QC & Defect Remediation Table

Run these 5 checks via `read_file` on every generated file before delivery:

| Defect Observed in `read_file` | Root Cause in Prompt | Deterministic Fix |
|---|---|---|
| **Garbled / misspelled text or fake UI gibberish** | Asking the raster model to render dense paragraphs, charts, or UI chrome | Strip all text > 5 words (`Exclude all text and labels`); render clean visual plate and overlay real HTML/SVG typography |
| **Generic AI look (purple/cyan neon, plastic skin, glowing halos)** | Vague quality adjectives (`futuristic, modern, premium, 8k`) triggered training-average priors | Delete abstract adjectives; name real camera lens, physical materials (cotton, brass, travertine), and natural light direction |
| **Headline unreadable over hero image** | High-frequency detail across 100% of canvas | Re-prompt with explicit spatial reservation (`Left 45% calm low-contrast negative space`) or place image in split grid instead of full-bleed overlay |
| **Background mismatch / harsh rectangular seam in UI** | Prompted `"transparent background"` (often yields baked checkerboard) or mismatched gray | Match exact solid surface hex/color in prompt, or derive a clean alpha matte via FFmpeg/canvas keying—never mask organic subjects with a lazy CSS circle/radial gradient |
| **Cluttered focal hierarchy ("everything is loud")** | Multiple competing metaphors or >3 saturated colors in one frame | Reduce to 1 primary focal object + max 1 supporting prop, and lock palette to 60/30/10 neutral-to-accent ratio |
