---
name: 3d-design
description: "[Unified 3D Models, WebGL & Shaders Hub] Interactive Three.js / React Three Fiber 3D scenes, procedural 3D models, shaders, and cloud Genie 4 interactive 3D worlds. DO NOT USE for 2D flat SVG graphics (use brandkit or diagram-design)."
---

# 3D Design (`/3d-design`) — Unified 3D & WebGL Hub

One entry point for 3D scenes, procedural 3D assets, shaders, and interactive 3D worlds—tuned for **Intel Iris Plus 1GB / 8GB RAM**.

## Intent-to-Reference Router

| User Need | Load Reference (1-Hop) | Engine / Output |
|---|---|---|
| **Interactive 3D WebGL / R3F Scene** | [references/threejs-webgl.md](references/threejs-webgl.md) | Three.js / `@react-three/fiber`, PBR lighting, `InstancedMesh`, disposal |
| **Real-Time AI 3D World (Cloud)** | [references/cloud-3d-and-shaders.md](references/cloud-3d-and-shaders.md) | Cloud `genie-4-live-world` (`models/genie-4` 24fps stream) |
| **Image -> Procedural 3D / Shaders** | [references/cloud-3d-and-shaders.md](references/cloud-3d-and-shaders.md) | `img2threejs`, `paper-design/shaders`, `figma-3d-transforms` / `figma-shaders` |

## Hardware Guardrails (Intel Iris Plus 1GB / 8GB RAM)
- **Strict Local Ban**: Never install or run local 3D diffusion weights (Hunyuan3D, TripoSR, Blender Cycles GPU).
- **WebGL Memory & GPU Safety**: Cap `setPixelRatio(Math.min(window.devicePixelRatio, 2))`, limit dynamic shadow lights to 1–2, use KTX2/WebP textures, and always run `disposeMesh` / `disposeMaterial` on unmount.
