---
name: motion-design
description: "[Unified Motion, Animation & AI Video Hub] Web GSAP scroll animations, living SVG mascots, motion tokens, cloud AI video (Gemini Omni Flash), and FFmpeg GIF/MP4 post-processing. DO NOT USE for interactive 3D WebGL (use 3d-design) or static logos (use brandkit)."
---

# Motion Design (`/motion-design`) — Unified Animation & Video Hub

One entry point for all motion, animated graphics, and video workflows—optimized for an **8GB RAM / integrated GPU** host.

## Intent-to-Reference Router

| User Need | Load Reference (1-Hop) | Engine / Output |
|---|---|---|
| **Web Scroll & UI Choreography** | [references/gsap-scroll.md](references/gsap-scroll.md) | GSAP, ScrollTrigger, React `useGSAP`, `matchMedia` |
| **Timing Curves & Motion Tokens** | [references/motion-thinking.md](references/motion-thinking.md) | 7-phase pipeline, cubic-bezier & spring presets |
| **Animated SVG Mascot / Character** | [references/living-svg-mascot.md](references/living-svg-mascot.md) | Mathematical SVG idle breathing, blinks, acting loops (`rossark-motion`) |
| **AI Video & Keyframe Animation** | [references/cloud-ai-video.md](references/cloud-ai-video.md) | Cloud `gemini-omni-flash-api`, `gemini-api-cli`, `image-generator` |
| **Trim, Compress, GIF / WebP Export** | [references/ffmpeg-media.md](references/ffmpeg-media.md) | Serial-locked `ffmpeg` recipes (MP4, GIF, WebP, audio norm) |

## Host Guardrails (8GB RAM / No CUDA)
- **Zero Local AI Video Diffusion**: Never run ComfyUI, Wan2.1, or local video weights; route AI video generation to cloud (`gemini-omni-flash-api`).
- **60fps DOM Discipline**: Animate only GPU-composited properties (`transform`, `opacity`), respect `prefers-reduced-motion`, and serialize FFmpeg/video renders.
- **Vector & Math Animation (Lightweight)**: Lazy-load `.lottie` assets (`@lottiefiles/dotlottie-react`) with `prefers-reduced-motion` fallbacks; for mathematical/educational animations, prefer `academa-labs/manimgx` (Rust + `wgpu`) on-demand over heavy local ManimCE/LaTeX setups.
- **Open Media & Procedural SFX**: Query `api.openverse.org` (`wordpress/openverse`) for Creative Commons / Public Domain images and audio, or use `Leonxlnx/earshot` on-demand for lightweight CPU procedural SFX and audio analysis.
