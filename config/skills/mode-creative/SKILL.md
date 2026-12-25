---
name: mode-creative
description: "[Media & Brand Creation] Create images, video, animation, GIF, 3D, editorial SVG diagrams, slide decks, documents and Excel files, brand identity, logos, palettes, moodboards, banners and social posts. DO NOT USE for in-browser UI or website animation (use antislop-ui) or writing copy (use antislop-writing)."
---

# Mode-Creative — Brand, Images, Video, 3D, Decks & Office Files

> Host Guard (8GB RAM / 1GB VRAM, no CUDA): Zero local diffusion or 3D GPU weights. Route AI image/video/3D generation strictly to cloud APIs/plugins; serialize FFmpeg renders.

## 1. Core Creative Workflows
- **Raster Images & Visual QC**: Apply the **7-Slot Prompt Architecture** via `image-generator` / `gemini-api` with a **Mandatory Visual Inspect-and-Iterate Gate** (`read_file` every output before delivery).
- **Brand, SVG Logos & Palettes**: Enforce **Scene-First Polarity**, OKLCH contrast systems, and deterministic vector checks via `scripts/svg-logo-audit.js` (integer viewBox, 16px favicon legibility).
- **Video, Animation, GIF & 3D**: Produce cloud AI video (`gemini-omni-flash-api`), FFmpeg MP4/GIF exports (dual post-export verification), animated SVG mascots, Three.js/R3F (`DPR <= 2`, strict disposal), and Genie 4 cloud worlds.
- **Office Documents & Slide Decks**: Create, edit, calculate, and render `.docx`, `.xlsx`, and `.pptx` via standalone `@officecli/officecli` binary without LibreOffice/MS Office.
- **Boundaries**: Route in-browser UI & web GSAP motion to `/antislop-ui`, copywriting & AI watermark removal to `/antislop-writing`.

## References (1-Hop)
- `references/image-prompts-and-archetypes.md` — Read when crafting 7-slot raster image prompts, moodboards, Scene-First material archetypes, banners, social posts, or running 5-point visual QC.
- `references/brand-svg-and-color.md` — Read when designing geometric SVG brand marks (`scripts/svg-logo-audit.js`), animated SVG mascots, or OKLCH 60/30/10 brand palettes and contrast matrices.
- `referencesdiagram-design.md` — Read when creating publication-grade HTML/SVG architecture diagrams, pipelines, ERDs, sequence diagrams, or precision dataviz.
- `references/office-and-decks.md` — Read when creating, editing, calculating, or exporting `.docx`, `.xlsx`, or `.pptx` files via `@officecli/officecli`, slide decks, or Canva visual layouts.
- `references/cloud-video-and-3d.md` — Read when generating/editing AI video clips (Gemini Omni Flash), cloud Genie 4 3D worlds, or lightweight GLSL/WebGL shader effects.
- `references/ffmpeg-media.md` — Read when encoding MP4/GIF/WebM exports, workprints, or running dual post-export verification.
- `references/threejs-webgl.md` — Read when building interactive Three.js / R3F 3D scenes with strict 8GB RAM disposal.
