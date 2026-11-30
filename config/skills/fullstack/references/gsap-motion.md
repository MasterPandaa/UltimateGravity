# GreenSock GSAP Motion Protocol: Animation Standards & Anti-Leak

Canonical reference guide for engineering high-craft interactive web animations using **GSAP (GreenSock Animation Platform)** cleanly, eliminating memory leaks in React/Next.js, and sustaining 60 FPS performance.

---

## 1. React / Next.js Integration & Context Cleanup (Mandatory useGSAP)

The most common AI failure when authoring GSAP in React is **memory leaks** and duplicate animation triggers caused by React 18+ render cycles (*StrictMode remounting*).

### Standard Rules:
- **Always use `@gsap/react` and the `useGSAP` hook**:
  Never use raw `useEffect` without properly cleaning up `gsap.context()`. The `useGSAP` hook automatically wraps animations in a `gsap.context()` and reverts all timelines when the component unmounts.

```tsx
// ✅ CORRECT: Using useGSAP with automatic scoping
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function HeroFeature() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // All selectors inside are automatically scoped to containerRef!
      gsap.from(".card", {
        y: 40,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="grid grid-cols-3 gap-6">
      <div className="card">Feature 1</div>
      <div className="card">Feature 2</div>
      <div className="card">Feature 3</div>
    </div>
  );
}
```

---

## 2. `autoAlpha` vs. `opacity` (Pointer Events Block Bug)

- **The Pitfall**: Setting `opacity: 0` only conceals elements visually. The transparent element **remains in the DOM and intercepts pointer/click events**, blocking user interactions with underlying buttons.
- **Canonical Solution**: Always use **`autoAlpha`** instead of `opacity`.
  - `autoAlpha: 0` $\to$ Sets `opacity: 0` AND `visibility: hidden` (element does not block pointer events).
  - `autoAlpha: 1` $\to$ Sets `visibility: visible` AND animates `opacity: 1`.

```javascript
// ❌ WRONG (Blocks user clicks on underlying elements)
gsap.to(".modal", { opacity: 0, duration: 0.3 });

// ✅ CORRECT (Safe & zero pointer-event obstruction)
gsap.to(".modal", { autoAlpha: 0, duration: 0.3 });
```

---

## 3. GPU Compositor Optimization: Transform Coordinates

- **Strictly Prohibited**: Animating layout properties: `top`, `left`, `right`, `bottom`, `width`, `height`, `margin`, `padding`. These trigger CPU-bound *layout thrashing* and reflows.
- **Always Use GPU Transforms**:
  - Use `x` and `y` (pixel translations).
  - Use `xPercent` and `yPercent` for translations relative to element dimensions (e.g., centering via `xPercent: -50, yPercent: -50`).
  - Use `scale` and `rotation`.

```javascript
// ❌ WRONG (CPU Layout Reflow - Jitters on mobile)
gsap.to(".box", { left: 200, top: 100 });

// ✅ CORRECT (GPU Hardware Accelerated - 60 FPS)
gsap.to(".box", { x: 200, y: 100, force3D: true });
```

---

## 4. Timeline Position Parameters (Precision Sequencing)

When choreographing animation sequences via `gsap.timeline()`, avoid brittle hardcoded delays (`delay: 1.2`). Use **position parameters**:

| Parameter | Meaning | Example |
|---|---|---|
| `"+=0.2"` | Delay 0.2s after the previous animation finishes | `.to(".el2", { x: 100 }, "+=0.2")` |
| `"-=0.2"` | Overlap: start 0.2s BEFORE previous animation finishes | `.to(".el2", { x: 100 }, "-=0.2")` |
| `"<"` | Start **simultaneously** with the start of previous animation | `.to(".icon", { scale: 1.2 }, "<")` |
| `"<0.1"` | Start 0.1s after the start of previous animation | `.to(".text", { autoAlpha: 1 }, "<0.1")` |
| `">"` | Start immediately when previous animation ends (default) | `.to(".el2", { x: 100 }, ">")` |

---

## 5. ScrollTrigger Best Practices & Responsive Layouts

When using the `ScrollTrigger` plugin:
1. **Register Plugin Once**: `gsap.registerPlugin(ScrollTrigger);` at entry point or root file.
2. **Refresh After Fonts Load (`taste-gsap`)**: Call `document.fonts?.ready.then(() => ScrollTrigger.refresh())` after registering scroll pins/triggers so web font swaps never shift trigger offsets.
3. **Remove `markers: true`**: Never leave `markers: true` in production environments.
3. **Responsive via `gsap.matchMedia()`**:
   Use `gsap.matchMedia()` so scroll-driven animations cleanly disable or adapt on mobile viewports.

```tsx
useGSAP(() => {
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    // Desktop animation: pin and scrub
    gsap.to(".hero-video", {
      scrollTrigger: {
        trigger: ".hero-container",
        start: "top top",
        end: "+=1000",
        scrub: 1,
        pin: true,
      },
      scale: 1.5,
    });
  });

  mm.add("(max-width: 767px)", () => {
    // Mobile animation: gentle fade without expensive pinning
    gsap.to(".hero-video", {
      scrollTrigger: {
        trigger: ".hero-container",
        start: "top 80%",
      },
      autoAlpha: 1,
    });
  });
});
```

---

## 6. Official GreenSock Engine Invariants (Absorbed from `greensock/gsap-skills`)

Authoritative patterns codified from the official GreenSock engineering guidelines:

### A. The ImmediateRender Invariant in Timelines
- **The Pitfall**: When chaining `.from()` or `.fromTo()` tweens inside a timeline sequence, GSAP renders the starting properties (`from` values) immediately on timeline compilation. If a `.from()` tween is scheduled 2 seconds into a sequence, its starting state will flash immediately on page load, disrupting earlier animations.
- **The Invariant**: Always set `immediateRender: false` on any non-initial `.from()` or `.fromTo()` call in a sequenced timeline:
  ```typescript
  const tl = gsap.timeline();
  tl.to(".intro", { autoAlpha: 1, duration: 0.5 })
    .from(".card", { y: 30, autoAlpha: 0, duration: 0.4, immediateRender: false }, "+=0.2");
  ```

### B. Flip Plugin (Seamless DOM Layout & Hierarchy Transitions)
- When animating elements across DOM parent changes, flex-direction switches, or dynamic grid filtering, never calculate manual pixel offsets:
  ```typescript
  import { Flip } from "gsap/Flip";
  gsap.registerPlugin(Flip);

  // 1. Capture initial bounding boxes
  const state = Flip.getState(".grid-item");

  // 2. Perform DOM / class mutations
  container.classList.toggle("grid-expanded");

  // 3. Animate layout transition at 60 FPS without layout thrashing
  Flip.from(state, {
    duration: 0.5,
    ease: "power2.inOut",
    stagger: 0.05,
    absolute: true, // Prevents document reflow collision
  });
  ```

### C. Observer Plugin (High-Frequency Gesture & Event Throttling)
- For gesture detection (wheel, touch, swipe, pointer velocity), avoid binding raw `window.addEventListener('wheel')` which overloads the event loop.
- Use `Observer.create()` with built-in debouncing and hardware event normalization:
  ```typescript
  import { Observer } from "gsap/Observer";
  gsap.registerPlugin(Observer);

  Observer.create({
    target: window,
    type: "wheel,touch,pointer",
    onUp: () => goToPrevSection(),
    onDown: () => goToNextSection(),
    tolerance: 15,
    preventDefault: true,
  });
  ```

---

## 7. Offscreen Gating & Async Leak Hardening (`optimize-web-animations`)

- **Only Play in View**: Gate canvas/WebGL/physics `requestAnimationFrame` loops, marquees, and heavy GSAP ambient timelines with `IntersectionObserver`; cancel RAF when offscreen and resume on re-entry.
- **Async Unmount Guard**: Guard async asset/texture loaders with an `isDisposed` boolean and immediately dispose resolved Three.js/WebGL geometries, materials, textures, and renderers if they finish after unmount.
- **Stable Cleanup References**: Capture mutable `ref.current` values inside the effect body before returning the cleanup function, and unregister exact `window`/`document` listener references plus all `Observer` instances on unmount.
