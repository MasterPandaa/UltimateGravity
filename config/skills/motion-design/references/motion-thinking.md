---
name: motion-thinking
description: "[Web Motion Conceptual Framework] Structured thinking framework for code-driven animations, 7-phase motion planning, easing curves, and duration timing. DO NOT USE for mathematical living SVG characters (use rossark-motion) or GSAP timeline code (use gsap-skills)."
---

# Motion Thinking: Structured Choreography & Micro-Interactions

A structured cognitive framework for building deliberate, physics-grounded animations with code. Poor motion is rarely a syntax defect; it stems from architectural missteps: unmotivated movement, uniform mechanical timing, or excessive disjointed effects.

## Table of Contents

- [Core Principles](#core-principles)
- [Selecting Execution Modes](#selecting-execution-modes)
- [The 7-Phase Motion Pipeline](#the-7-phase-motion-pipeline)
- [Anti-Generic Motion Rules](#anti-generic-motion-rules)
- [Character Animation & Pacing Principles](#character-animation-pacing-principles)
- [Duration, Easing & UI Personality Standards](#duration-easing-ui-personality-standards)
- [Precision Micro-Interactions (Interfaces.dev)](#precision-micro-interactions-interfacesdev)
- [References](#references)

---

## Core Principles

Motion communicates **state change**. Every animated element must serve one of these four discrete purposes—if it satisfies none, remove it:

1. **Direct Attention**: *"Focus here first."*
2. **Explain Spatial Relationships**: Where an element emerges from, where it recedes, and how hierarchy shifts.
3. **Provide Tactile Feedback**: Acknowledging user interaction (press, expand, toggle, confirm).
4. **Establish Character & Brand**: A single bespoke signature moment distinguishing the product.

User-initiated motion (hover, click, sheet open) can be frequent and snappy. Automated ambient motion (page-load, idle floats) must remain minimal: a single well-choreographed hero moment is far more impactful than fading up every section.

---

## Selecting Execution Modes

| Context | Mode | Execution Profile |
|---|---|---|
| Bugfix in existing CSS keyframes, correcting pivot points (`transform-origin`), adjusting duration | **Quick-Patch (Surgical)** | Skip narrative planning. Directly patch target lines in CSS/TSX. |
| Single component micro-interaction, button state, tooltip, modal open | **Lean** | 1 key moment, single file, zero extra dependencies when CSS/WAAPI suffices. |
| Complex landing page hero, scrollytelling, multi-element choreography, canvas | **Deep** | Full 7-phase pipeline: spatial inventory, timing curves, storyboard, and QA. |

---

## The 7-Phase Motion Pipeline

1. **Motivation & Intent**: Define what information the motion conveys and who initiates it.
2. **Spatial Inventory**: Map resting states, dimensions, and DOM parent boundaries.
3. **Choreography & Timeline**: Establish staggering, entry vectors, and parent-child hierarchy. For multi-scene explainers or video-style sequences, draft a lightweight **Scene Blueprint (`scenes.md`)** first (scene duration, transition vector, audio/caption cue, and animated properties) before writing GSAP/SVG/Canvas code.
4. **Physics & Easing**: Select appropriate bezier curves or spring dynamics.
5. **Implementation**: Build with GPU-accelerated properties (`transform`, `opacity`).
6. **Responsive & a11y Audit**: Respect `prefers-reduced-motion` and mobile viewports.
7. **Performance QA**: Verify 60fps frame rate without layout thrashing.

### Video & Motion Sequence Gate (Workprint-First)
- **Causal Arc**: State multi-shot sequences causally (*"this happens, so that happens"*) and render a single proof image early.
- **Proof Biggest Doubt**: Test the riskiest transition, contact point, or small-text readability cheaply before building the full timeline.
- **Low-Res Workprint Gate**: Assemble a full end-to-end workprint with synced audio at reduced resolution (e.g., `960x540`) and review first/last frames, cut joins, and fast-motion peaks before rendering a `1920x1080` master.

---

## Anti-Generic Motion Rules

1. **No Stagger Clones**: Never apply an identical 0.1s stagger across 20 list items. Cap staggers at 4–6 items maximum.
2. **No Uniform Linear Easing**: Avoid `linear` or default `ease` on spatial translation. Use custom cubic-beziers or springs.
3. **Never Animate Layout Properties**: Forbid animating `width`, `height`, `top`, `left`, `margin`, or `padding`. Animate strictly `transform` (`translate3d`, `scale`) and `opacity`.
4. **Respect Reduced Motion**: Always provide immediate state changes when `prefers-reduced-motion: reduce` is active.

---

## Character Animation & Pacing Principles

Synthesizes Disney's 12 Principles adapted for UI engineering:
- **Anticipation**: A subtle contraction before a primary expansion (e.g. `scale(0.97)` before exploding into full view).
- **Follow-Through & Overlap**: Secondary elements (dropdown carets, child badges) resolve slightly after the primary container settles.
- **Ease-In and Ease-Out**: Movement accelerates from rest and decelerates smoothly into the final coordinate.

---

## Duration, Easing & UI Personality Standards

| Interaction Type | Recommended Duration | Easing Curve | Character |
|---|---|---|---|
| Micro-feedback (button click, toggle) | 100ms – 150ms | `cubic-bezier(0.2, 0, 0, 1)` | Snappy & tactile |
| Component reveal (dialog, popover) | 200ms – 300ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Smooth deceleration |
| Page transition / Hero load | 400ms – 600ms | Spring (`stiffness: 100, damping: 20`) | Organic & cinematic |

---

## Precision Micro-Interactions (Interfaces.dev)

- **Pivot Correctness**: When animating limbs or rotating badges in SVG, always declare `transform-box: fill-box; transform-origin: <x> <y>;` to anchor to the element's actual geometry.
- **Tactile Scaling**: Limit press compression to `active:scale-[0.97]`. Compressing past 0.95 breaks visual alignment.
- **Frame Continuity**: Avoid animating borders; animate pseudo-element focus rings with `opacity` to prevent 1px layout reflows.

---

## Expressive / Anime-Comic Micro-Interactions (Opt-In Theme)

Use only when the product brand calls for high-personality, stylized feedback (gaming, anime/comic, creator tools, or playful consumer apps). Dial intensity to match brand tone, and **strictly enforce GPU-only properties** (`transform`, `opacity`, SVG `stroke-dashoffset`) plus `prefers-reduced-motion: reduce` fallbacks.

| Component | Signature Pattern | GPU-Safe Implementation |
|---|---|---|
| **Button** | Squash & stretch + slash impact | Two-axis `scaleX`/`scaleY` keyframe (`1.06, 0.92` -> `1, 1`) + pseudo-element diagonal `translate3d`/`opacity` slash sweep |
| **Toggle** | Smear frame + overshoot | Directional `scaleX` stretch mid-travel + `--ease-spring` settle on thumb |
| **Slider** | Elastic overshoot + live counter | Spring-damped thumb `scale` + pop-scale live value badge on drag/release |
| **Checkbox** | Brush stroke + ink splatter | SVG `stroke-dashoffset` draw-in + brief radial particle `scale`/`opacity` burst |
| **Rating** | Staggered pop + sparkle | Sequential `scale` pop (capped <= 5 items, <= 40ms stagger) + SVG sparkle burst |
| **Progress** | Surge loading + smoke puff | `transform: translate3d` shimmer/surge inside clipped track + subtle puff `opacity`/`scale` at tip |
| **Toast** | Drop-in impact + screen shake | Fast `translateY` drop with overshoot + localized container `translateX(±3px)` shake (never shake `<body>` or full-page wrappers; disable under `prefers-reduced-motion`) |
| **Tooltip** | Elastic pop + emote lines | Origin-aware `scale` spring + brief SVG/CSS emote accent lines (`opacity`/`transform`) |

---

## References
- `references/gsap-scroll.md`: Production-ready GSAP scroll choreography, timeline architectures, and easing curves.
- `antislop-ui/reference/animate.md`: Purpose-driven micro-interaction choreography and CSS transition tokens.
