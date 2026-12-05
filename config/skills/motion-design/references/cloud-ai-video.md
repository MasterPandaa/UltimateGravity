# Cloud AI Video & Keyframe Animation

Use this reference when generating or editing animated videos (`.mp4`) without stressing the local 8GB RAM / integrated GPU host.

## Routing & Host Guard
- **Strict Local Ban**: NEVER install or run ComfyUI, Wan2.1, Stable Video Diffusion, or local diffusion weights on this host.
- **Text-to-Video & Keyframe Transitions**: Load `C:\Users\Luthfi\.gemini\config\plugins\gemini-api\skills\gemini-omni-flash-api\SKILL.md` (`gemini-omni-1.2-flash`, `3s–15s`, `360p`/`720p`/`1080p`, first/last frame transitions).
- **Audio / Music / Image Keyframes**: Use `gemini-api-cli` (`C:\Users\Luthfi\.gemini\config\plugins\gemini-api\skills\gemini-api-cli\SKILL.md`) or built-in `image-generator` subagent to create `--first-frame` / `--last-frame` PNGs first.
- **Programmatic React/Rust Video**: For deterministic data/UI videos, inspect `FUTURE_SKILLS_BACKLOG.md` (`dmtrkovalenko/fframes` Rust renderer preferred on 8GB RAM over Chromium `remotion`).
- **Pre-Flight Check**: Verify `GEMINI_API_KEY` is configured before invoking cloud video scripts.
