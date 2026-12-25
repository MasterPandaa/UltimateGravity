# Cloud AI Video, Interactive 3D Worlds & Shaders (8GB RAM Safe)

## Cloud AI Video & Keyframe Animation

Use this reference when generating or editing animated videos (`.mp4`) without stressing the local 8GB RAM / integrated GPU host.

### Routing & Host Guard
- **Strict Local Ban**: NEVER install or run ComfyUI, Wan2.1, Stable Video Diffusion, or local diffusion weights on this host.
- **Text-to-Video & Keyframe Transitions**: Load `C:\Users\Luthfi\.gemini\config\plugins\gemini-api\skills\gemini-omni-flash-api\SKILL.md` (`gemini-omni-1.2-flash`, `3s–15s`, `360p`/`720p`/`1080p`, first/last frame transitions).
- **Audio / Music / Image Keyframes**: Use `gemini-api-cli` (`C:\Users\Luthfi\.gemini\config\plugins\gemini-api\skills\gemini-api-cli\SKILL.md`) or built-in `image-generator` subagent to create `--first-frame` / `--last-frame` PNGs first.
- **Pre-Flight Check**: Verify `GEMINI_API_KEY` is configured before invoking cloud video scripts.

### Multi-Shot Visual Continuity & Quota-Safe Fallback
- **Cross-Shot Continuity Chain (`yi1108/printfilm` pattern)**: For multi-shot AI videos/short stories, lock a canonical style & character reference sheet first, and feed the previous shot's anchor/end frame into the next shot's reference (`--first-frame` / reference image) so characters, lighting, and art direction stay consistent across scenes.
- **Quota-Safe Still-Image Fallback**: When cloud video quota is tight or full-motion video is unnecessary, generate consistent storyboard stills + cloud TTS voiceover and compose smooth pan/zoom camera motion and subtitles locally via FFmpeg (`references/ffmpeg-media.md`).

### Motion Direction & Independent Visual Review

> **Pattern Origin**: Absorbed from `Leonxlnx/cinetic` (MIT) and `kanaworksai-hue/effekseer-vfx-skill` (MIT).

- **Storyboard / Blockout Gate First**: Present actual on-screen words, key poses, and beat timings (blockout) for review before polishing textures or rendering final clips (*Blockout -> Detail -> Polish*).
- **Play-the-Words-Alone & One Place to Read**: Test captions/voiceover at target pace without UI and cut lines that merely announce the next shot or repeat visible labels; keep one optically centered reading slot (`1–5` words, ~5–8% frame height) per beat.
- **Zero Dead Opening**: Start the first 2 seconds immediately on the outcome, an interrupted action, or a concrete product detail rather than blank/logo-only intros.
- **Independent Blind Visual Review**: For high-stakes launch videos or VFX sequences, score exported frames against the brief rubric via a fresh reviewer subagent that does **not** see the generation recipe/prompt.

---

## Cloud 3D Worlds, Shaders & Procedural Generators

Use this reference for real-time AI 3D worlds, Figma 3D/shaders, or converting concept images into lightweight procedural 3D code.

### Routing & Host Guard (Intel Iris Plus 1GB / 8GB RAM)
- **Strict Local Ban**: NEVER run local 3D diffusion models (Hunyuan3D, TripoSR, Blender Cycles GPU) on this host.
- **Interactive 3D Worlds (Cloud 24fps)**: Load `C:\Users\Luthfi\.gemini\config\plugins\gemini-api\skills\genie-4-live-world\SKILL.md` (`models/genie-4` over Live Interactions WebRTC/WebSocket; always call `.complete()` on exit).
- **Image-to-Procedural Three.js**: For animation-ready TypeScript `THREE.Group` models without heavy `.glb` blobs, consider `img2threejs/img2threejs` on demand.
- **Lightweight Headless Blender Alternative (`wrong-nebula/forma`)**: For parametric/CAD/B-rep 3D asset generation (`.glb`, `.stl`, `.3mf`, `.svg`, `.png`) on 8GB RAM without running Blender, use the pure-Rust `forma` CLI on-demand (prefer CLI over permanent MCP to preserve the `<= 150` MCP tool cap).
- **Canvas & Figma Shaders / 3D**:
  - Web canvas shaders: `paper-design/shaders` or `miseryco/shaderpad` for zero-dependency lightweight WebGL fragment shaders without heavy boilerplate.
  - Figma 3D & shaders: `figma-3d-transforms` and `figma-shaders` plugin skills.
