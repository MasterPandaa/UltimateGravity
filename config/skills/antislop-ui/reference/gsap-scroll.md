
# GSAP Skills: GreenSock Production Animation Standards

Ensures all GSAP animations are performant, 60fps, responsive, and free of memory leaks or ScrollTrigger layout jank.

## 1. Non-Negotiable Core Rules

1. **React / Next.js Lifecycle (`useGSAP`)**:
   - Always use `@gsap/react` with the `useGSAP()` hook. Never use raw `useEffect` without proper cleanup.
   ```tsx
   import { useGSAP } from '@gsap/react';
   import gsap from 'gsap';
   import { ScrollTrigger } from 'gsap/ScrollTrigger';

   gsap.registerPlugin(ScrollTrigger, useGSAP);

   useGSAP(() => {
     gsap.from('.box', { opacity: 0, y: 30, duration: 0.8, stagger: 0.1 });
   }, { scope: containerRef }); // Scoped selectors prevent cross-component contamination
   ```
2. **ScrollTrigger Discipline**:
   - Always provide explicit `start` and `end` triggers (e.g. `start: "top 80%"`).
   - Use `scrub: 1` or `scrub: 0.5` for smooth momentum-based scrubbing.
   - For pinned elements, ensure the container has sufficient scroll height.
   - Run `ScrollTrigger.refresh()` after dynamic content loads or DOM measurements change.
3. **Properties to Animate (GPU Acceleration)**:
   - **Allowed**: `x`, `y`, `scale`, `rotation`, `opacity`, `autoAlpha` (`opacity` + `visibility: hidden` when 0).
   - **Strictly Banned**: Animating `top`, `left`, `margin`, `padding`, `width`, `height` (triggers layout reflows and drops frame rate).
4. **Responsive Motion (`gsap.matchMedia`)**:
   - Never run heavy desktop scroll animations on mobile viewports:
   ```ts
   const mm = gsap.matchMedia();
   mm.add("(min-width: 768px)", () => {
     // Desktop timeline
   });
   mm.add("(max-width: 767px)", () => {
     // Mobile fallback
   });
   ```

## 2. Animation Choreography Standards

- **Default Ease**: Use `power2.out` for entry animations; `power1.inOut` for continuous transitions; `expo.out` for dramatic cards.
- **Micro-Interaction Timings**:
  - Hover states: `0.2s`–`0.3s`.
  - Content reveal / stagger: `0.5s`–`0.8s` with `stagger: 0.08`.
  - Hero introduction: `1.0s`–`1.4s` total sequence time.

## 3. Checklist Before Delivery

- [ ] Plugin registered with `gsap.registerPlugin(...)`.
- [ ] Scoped cleanly using `useGSAP({ scope: ... })` in React.
- [ ] No `transition: all` present in CSS on elements animated by GSAP (prevents CSS/GSAP style conflicts).
- [ ] Animations adhere to `prefers-reduced-motion`:
  ```ts
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable or instant-resolve
  }
  ```

## 4. Scrollytelling & Dimensional Depth Discipline
When building narrative scroll landing pages:
1. **Device Variety & Engineered Peak**: Vary scroll mechanics across sections (never repeat the same reveal device twice in a row), design a clear feeling curve with **one engineered peak** (most scroll room and silence before it), and ensure the final screen resolves cleanly rather than trailing off into a footer.
2. **Dimensional Hero Layering**: Separate background, subject, foreground, and atmospheric planes with controlled relative movement while keeping headline text as crisp selectable markup (never baked into images) with localized scrims instead of full-frame dark overlays.
3. **Smooth Scroll & Dual Observer Architecture**: Never hijack native scrollbar keyboard/ARIA behavior (use Lenis/native-scroll wrappers), decouple IntersectionObserver trigger logic from GPU transform loops, and auto-disable heavy parallax on touch devices (`@media (pointer: coarse)`).
4. **Anti-Slop Ship-Blockers**: Ban generic claymation dioramas as defaults, `01 / 06` section counters, animated "scroll to explore" mouse icons, invented counter metrics, and autoplaying audio on scrub clips. Verify scroll states at multiple positions across desktop, mobile (`390x844`), and `prefers-reduced-motion`.
5. **5-Checkpoint Scroll Verification & Stalled-Pin Check** (*from `scrolltide/ai-studio-skill`*): Verify scroll-driven scenes at five explicit scroll depths (`0%`, `25%`, `50%`, `75%`, `100%`) across desktop and mobile viewports; explicitly detect and fail stalled pins, overlapping pinned layers, clipped headlines, or non-recovering opacity traps.
