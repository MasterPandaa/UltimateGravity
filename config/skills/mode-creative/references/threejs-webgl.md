
# Three.js: Interactive 3D WebGL Architecture

Technical implementation standards for high-performance, responsive 3D WebGL applications utilizing **Three.js** (r150+) and modern shader pipelines.

## Table of Contents

- [1. Modern Scene Foundation](#1-modern-scene-foundation)
- [2. Vanilla TypeScript Implementation Pattern](#2-vanilla-typescript-implementation-pattern)
- [3. Performance Optimization & WebGL Memory Disposal](#3-performance-optimization-webgl-memory-disposal)
- [4. React Three Fiber (R3F) Integration](#4-react-three-fiber-r3f-integration)
- [5. References](#5-references)

---

## 1. Modern Scene Foundation

Every robust Three.js scene requires 4 foundational pillars:
1. **Scene**: The container graph holding all meshes, lights, cameras, and helpers.
2. **Camera**: `PerspectiveCamera` with dynamic FOV (typically 45°–60°) and viewport-responsive aspect ratios.
3. **Renderer**: `WebGLRenderer` configured with modern rendering standards:
   - `antialias: true` for clean edge geometry.
   - `outputColorSpace = THREE.SRGBColorSpace` (industry standard color accuracy in Three.js r152+).
   - `toneMapping = THREE.ACESFilmicToneMapping` for photorealistic exposure.
   - `setPixelRatio(Math.min(window.devicePixelRatio, 2))` — caps rendering resolution to prevent GPU overload on Retina/4K displays.
4. **Animation Loop**: Frame-rate independent updates using `requestAnimationFrame` and delta timing via `THREE.Clock`.

---

## 2. Vanilla TypeScript Implementation Pattern

```typescript
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class SceneController {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private controls: OrbitControls;
  private clock: THREE.Clock;

  constructor(container: HTMLElement) {
    this.scene = new THREE.Scene();
    this.clock = new THREE.Clock();

    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    this.camera.position.set(0, 2, 5);

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(this.renderer.domElement);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;

    // Responsive resize listener
    window.addEventListener('resize', this.onResize);
    this.animate();
  }

  private onResize = (): void => {
    const parent = this.renderer.domElement.parentElement;
    if (!parent) return;
    this.camera.aspect = parent.clientWidth / parent.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(parent.clientWidth, parent.clientHeight);
  };

  private animate = (): void => {
    requestAnimationFrame(this.animate);
    const delta = this.clock.getDelta();
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  public destroy(): void {
    window.removeEventListener('resize', this.onResize);
    this.controls.dispose();
    this.renderer.dispose();
  }
}
```

---

## 3. Performance Optimization & WebGL Memory Disposal

Unlike standard DOM elements, WebGL geometries, textures, and render targets are allocated directly in GPU memory and **are not automatically garbage-collected by JavaScript**:

### Mandatory Disposal Routine:
```typescript
function disposeMesh(mesh: THREE.Mesh): void {
  if (mesh.geometry) mesh.geometry.dispose();
  if (mesh.material) {
    if (Array.isArray(mesh.material)) {
      mesh.material.forEach((mat) => disposeMaterial(mat));
    } else {
      disposeMaterial(mesh.material);
    }
  }
}

function disposeMaterial(material: THREE.Material): void {
  material.dispose();
  // Dispose associated texture maps
  for (const key of Object.keys(material)) {
    const value = (material as any)[key];
    if (value && typeof value === 'object' && 'minFilter' in value) {
      value.dispose();
    }
  }
}
```

### Performance Invariants:
- **Batch Geometries**: Use `InstancedMesh` for rendering hundreds of identical meshes in a single GPU draw call.
- **Texture Optimization**: Compress textures into modern formats (KTX2 / WebP) rather than loading 4K PNGs.
- **Lighting Economy**: Limit dynamic shadow-casting lights to 1–2 key lights maximum. Bake static lighting into ambient environment maps (`RGBELoader` HDRIs).

---

## 4. React Three Fiber (R3F) Integration

When implementing 3D scenes within React or Next.js, encapsulate using `@react-three/fiber` and `@react-three/drei`:
- Use `<Canvas>` for lifecycle, pixel ratio, and resize handling.
- Leverage `useFrame((state, delta) => ...)` for delta-timed updates.
- Employ `<Suspense fallback={<Loader />}>` for asynchronous GLTF/GLB model loading via `useGLTF`.
- **Physics (`@react-three/rapier`)**: Prefer primitive colliders (`cuboid`, `ball`, `capsule`) over `trimesh`/`hull` on complex meshes, sleep idle rigid bodies, and cap active bodies to keep WASM physics smooth on 8GB RAM hosts.
- **Post-Processing (`@react-three/postprocessing`)**: Keep `<EffectComposer multisampling={0}>` and use at most 1–2 lightweight passes (e.g. `Bloom` with `mipmapBlur` + `ToneMapping`); avoid heavy screen-space passes (SSAO, stacked DOF) on 1GB integrated GPUs.

### Procedural-First 3D & Fail-Closed Guard
> **Pattern Origin**: Absorbed from `img2threejs/img2threejs` (Apache-2.0).

- **Procedural-First Code Over Heavy Blobs**: For standalone 3D objects from a single reference photo, prefer clean, version-controllable procedural Three.js `THREE.Group` code before reaching for heavy binary `.glb` assets.
- **Fail-Closed Paid-Generator Guard**: Never fabricate placeholder models or silently pretend a textured GLB succeeded when paid external mesh generators (e.g., Tripo/Hyper3D) or Blender `bpy` runtimes are unavailable or unauthorized; stop fail-closed and report missing prerequisites.

---

## 5. References
- Three.js Official Documentation: [threejs.org/docs](https://threejs.org/docs/)
- React Three Fiber Documentation: [r3f.docs.pmnd.rs](https://r3f.docs.pmnd.rs/)
