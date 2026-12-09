---
name: image-craft
description: "[AI Raster Image Prompting & Visual QC] 7-slot physical prompts, aspect-ratio framing, quoted text caps, and mandatory read_file verification for image-generator and gemini-api image. DO NOT USE for SVG icons/logos."
---

# Image Craft (`/image-craft`) — Structured Prompting & Visual QC

Deterministic workflow for generating, editing, and verifying raster illustrations, hero photography, textures, and concept boards on an **8GB RAM / zero-local-diffusion** host.

## 1. Engine & Model Routing (Cloud-Only)
- **Zero Local Weights**: Never run local Stable Diffusion, Flux, or ComfyUI on 8GB RAM.
- **Interactive Asset / Subagent**: Delegate to built-in `image-generator` with a complete 7-slot brief and explicit target path.
- **CLI / Batch / Iterative Edit**: Run `gemini-api image "<prompt>" --aspect-ratio <W:H> --image-size <1K|2K|4K> --out <path>` (`gemini-nano-banana-2.1` default; `-m gemini-3-pro-image` for strict layout/typography; `-m gemini-3.1-flash-lite-image` for rapid drafts; `-i <source.png>` for targeted image-to-image edits).

## 2. 7-Slot Prompt Architecture (Ban Buzzword Slop)
Never pad prompts with empty adjectives (`premium, cinematic, polished, ultra-detailed, 8k, trending`). Specify physical truth across 7 slots:
1. **Subject & Concrete Action**: Exact focal object, pose, count, and functional context.
2. **Framing & Optics**: Shot scale, camera angle, focal length (`50mm f/2.8`, `orthographic isometric`, `top-down flat-lay`), and negative-space zone reserved for UI copy.
3. **Lighting & Atmosphere**: Light source direction, color temperature, shadow hardness (`soft north-window diffused key`, `crisp studio rim light`).
4. **Materiality & Palette Anchors**: Real surface textures (matte anodized aluminum, uncoated cotton paper) and 2-3 named color anchors matching project tokens—never unprompted neon-purple/cyan glow.
5. **In-Image Text (Optional)**: Max 3-6 words in exact `"double quotes"`, specifying font class and surface placement. Prefer clean text-free plates when HTML/SVG overlay is possible.
6. **Medium Register**: Explicit medium (`editorial product photograph`, `risograph spot illustration`, `vector-clean flat key art`)—never mix conflicting mediums.
7. **Hard Exclusions**: Explicitly exclude `gibberish text, watermark, extra fingers/limbs, plastic skin sheen, fake floating UI chrome, purple-blue neon haze`.

## 3. Mandatory Visual Inspect-and-Iterate Gate
- **Never Ship Blind**: After every generation, inspect the saved image file via `read_file` before presenting or embedding it.
- **4-Check Visual Audit**: Verify (1) brief, aspect ratio, and reserved negative space match; (2) zero misspelled/garbled glyphs or anatomical distortions; (3) palette and luminance harmonize with target UI surface; (4) clean subject edges (no cheap circular/gradient fake cutouts).
- **Targeted Repair**: On any defect, run one corrective pass (`-i <draft.png>` or tightened 7-slot prompt) naming the exact defect to fix.

## References (1-Hop)
Consult [references/prompt-recipes-and-qc.md](references/prompt-recipes-and-qc.md) for domain templates (UI hero plates, spot illustrations, textures, iterative `-i` edits) and the 5-point Visual QC defect-remediation table.
