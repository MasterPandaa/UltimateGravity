# Cloud 3D Worlds, Shaders & Procedural Generators

Use this reference for real-time AI 3D worlds, Figma 3D/shaders, or converting concept images into lightweight procedural 3D code.

## Routing & Host Guard (Intel Iris Plus 1GB / 8GB RAM)
- **Strict Local Ban**: NEVER run local 3D diffusion models (Hunyuan3D, TripoSR, Blender Cycles GPU) on this host.
- **Interactive 3D Worlds (Cloud 24fps)**: Load `C:\Users\Luthfi\.gemini\config\plugins\gemini-api\skills\genie-4-live-world\SKILL.md` (`models/genie-4` over Live Interactions WebRTC/WebSocket; always call `.complete()` on exit).
- **Image-to-Procedural Three.js**: For animation-ready TypeScript `THREE.Group` models without heavy `.glb` blobs, consult `FUTURE_SKILLS_BACKLOG.md` (`img2threejs/img2threejs`).
- **Lightweight Headless Blender Alternative (`wrong-nebula/forma`)**: For parametric/CAD/B-rep 3D asset generation (`.glb`, `.stl`, `.3mf`, `.svg`, `.png`) on 8GB RAM without running Blender, use the pure-Rust `forma` CLI on-demand (prefer CLI over permanent MCP to preserve the `<= 150` MCP tool cap).
- **Canvas & Figma Shaders / 3D**:
  - Web canvas shaders: `FUTURE_SKILLS_BACKLOG.md` (`paper-design/shaders` / `MengTo/Skills` `unicorn-studio`), or `miseryco/shaderpad` for zero-dependency lightweight WebGL fragment shaders without heavy boilerplate.
  - Figma 3D & shaders: `figma-3d-transforms` and `figma-shaders` plugin skills.
