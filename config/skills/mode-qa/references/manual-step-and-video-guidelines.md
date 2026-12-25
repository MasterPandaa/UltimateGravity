# Manual Step PDF & Smooth Video Tutorial Generation (Reusable SSoT)

> **Scope:** Project-agnostic engine for generating visual **Manual Step PDFs** (dashed highlights + smart zoom) and smooth human-paced **MP4 Video Tutorials** (CDP screencast + visible cursor, zero login/seeding on camera) for any web application. Project-specific paths, accounts, logos, and branding overrides belong in each repository's local skill/reference.

## Table of Contents
1. [Preconditions & Tooling Stack](#1-preconditions--tooling-stack)
2. [Visual Manual Step PDF Engine](#2-visual-manual-step-pdf-engine)
3. [Smooth Video Tutorial (MP4) Engine](#3-smooth-video-tutorial-mp4-engine)
4. [Post-Generation Visual QC Gate](#4-post-generation-visual-qc-gate)

---

## 1. Preconditions & Tooling Stack
- **Browser Automation:** Python Playwright (`sync_playwright`) launching installed Chrome or Edge (`channel="chrome"` fallback `"msedge"`) to avoid extra Playwright browser downloads.
- **Default Viewport:** `1440 × 900` desktop; set requested theme (`color_scheme="dark"` plus any app color-mode storage key) and UI locale via `context.add_init_script(...)`.
- **Image & PDF Stack:** `Pillow` (dashed overlays & zoom crops), `ReportLab` (A4 PDF layout + TrueType fonts such as `segoeui.ttf`/`arial.ttf`), `pymupdf` (render PDF pages back to PNG for mandatory visual QC).
- **Video Stack:** Chrome DevTools Protocol `Page.startScreencast` + system `ffmpeg` / `ffprobe` (zero dependency on Playwright's bundled `ffmpeg` binary).
- **Scratch Hygiene:** Keep temporary capture scripts, raw screenshots, screencast frames, and QC renders in scratch/artifact storage — never inside application source directories.

---

## 2. Visual Manual Step PDF Engine

### 2.1 Capture with Exact DOM Coordinates
1. Map a complete chronological user journey (typically 16–32 atomic steps).
2. Capture raw `1440 × 900` PNGs while recording exact `locator.bounding_box()` rectangles into a JSON manifest (`steps_meta.json`). Never guess highlight or crop coordinates manually.
3. Prefer non-destructive captures (viewing stable records or filling forms without submitting); if temporary test data is required, tag and clean it up immediately after capture.

### 2.2 Clean Annotations & Smart Zoom (Pillow)
- **Dashed Bounding Boxes Only:** Highlight clicked controls, active menus, dropdowns, modals, alerts, and result panels with **dashed rounded rectangles** (`outline: #818CF8`, `width: 3px`, `dash: 11px / gap: 6px`, subtle translucent fill `rgba(99, 102, 241, 0.11)`). **Never draw click circles or target dots** over buttons, as they obscure button labels.
- **Smart Zoom Crops:** Crop tightly around dense UI regions (dropdown menus, modals, toolbars, form rows, badges) while preserving surrounding context, and wrap each output image in a crisp `2px` `#475569` border frame.

### 2.3 A4 Portrait PDF Template (ReportLab — Mimik-Plus Style)
- **Page 1 — Clean Minimal Cover:**
  - `G U I D E` eyebrow (`#64748B`), bold dark-navy title (`#1E1B4B`, `28pt`) on the left, and transparent brand PNG logo composited onto pure `#FFFFFF` RGB on the right (prevents ReportLab alpha-to-black artifacts).
  - Full-width `1.5pt` navy horizontal divider, followed by 3 metadata columns: `STEPS` (large `#4F46E5` count), `CREATED`, and `SOURCE` (`#4F46E5`). Keep the cover uncluttered (no large prose boxes).
- **Step Pages — Strictly 2 Steps per A4 Page:**
  - Running header: Document title (left) + `Steps X–Y of N` (right) + `#CBD5E1` rule.
  - Running footer (all pages): Confidentiality note (left) | Project/Author label (center) | `page / total` (right).
  - Each step row: `58pt` left column with bold indigo step number (`01`, `02`, ...) + right column with `0.9pt` navy rule, concise natural caption, underlined page URL (`#4F46E5`), and aspect-ratio-preserving screenshot capped at `max_height = 248pt` so 2 steps always fit with zero overflow.
- **Caption Style:** Use short, direct, everyday user language while keeping exact UI labels in quotes/bold (avoid robotic or overly formal technical jargon).
- **XML Escaping Guard:** Always escape `&`, `<`, and `>` (`&amp;`, `&lt;`, `&gt;`) in all ReportLab `Paragraph` text so placeholders like `<Date>` or `<Gate>` are never silently stripped.

---

## 3. Smooth Video Tutorial (MP4) Engine

### 3.1 Three-Phase Off-Camera Hygiene (Pure Steps on Camera)
1. **Phase 1 — Off-Camera Pre-Seed & Login:**
   - Pre-seed realistic sample data via API before recording starts. Use a **separate API account** from the UI recording account to prevent active-session logout collisions, and fetch dynamic cascading dropdown options from the API instead of hardcoding brittle values.
   - Complete UI login (handling any active-session dialog), navigate to the target start screen (e.g., `Home` dashboard), verify theme/locale, and wait until fully rendered.
2. **Phase 2 — On-Camera Recording via CDP `Page.startScreencast`:**
   - Attach `ctx.new_cdp_session(page)` and start `Page.startScreencast` (`format="jpeg"`, `quality=92`, `maxWidth=1440`, `maxHeight=900`, `everyNthFrame=1`) **only after** the starting screen is 100% painted (guarantees frame `0.0s` has zero login/seeding/blank flash).
   - Capture an explicit `page.screenshot()` as Frame 0 on start and a final screenshot right before stopping.
   - Store `(time.monotonic(), frame_path)` per frame and acknowledge immediately via `Page.screencastFrameAck`.
3. **Phase 3 — Off-Camera Cleanup (`finally` block):**
   - Delete every temporary seeded/created record inside a `finally` block and assert post-cleanup state returns to baseline.

### 3.2 Realistic Visible Cursor & Natural Human Pacing
- **Persistent Cursor Overlay:** Inject via `context.add_init_script(...)` a crisp white-outlined dark SVG arrow cursor (`position: fixed`, `pointer-events: none`, `z-index: 2147483647`, subtle drop shadow) plus a brief transient click ripple (`360ms` fade-out) shown only during clicks.
- **Human-Like Motion:** Interpolate cursor movement along a slight quadratic Bezier arc with smoothstep ease-in-out (`0.35–1.05s` scaled by travel distance, `~45 steps/sec`).
- **Relaxed Pacing:** Hover `0.25–0.45s` before clicks, type at `55–80ms/key`, scroll incrementally via `mouse.wheel` over `0.75–0.95s`, wait for dependent cascading dropdowns (`locator.is_enabled()`) before clicking, and hold `1.2–2.8s` on auto-fills, dialogs, and final success toasts.

### 3.3 Real-Time 30fps FFmpeg Mastering
Write an FFmpeg `concat` demuxer manifest using real elapsed wall-clock durations (`ts[i+1] - ts[i]`) and encode to universally playable H.264 MP4:
```powershell
ffmpeg -y -f concat -safe 0 -i concat.txt `
  -vf "scale=1440:900:force_original_aspect_ratio=decrease,pad=1440:900:(ow-iw)/2:(oh-ih)/2,fps=30" `
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart -an `
  "tutorial.mp4"
```

---

## 4. Post-Generation Visual QC Gate
- **PDF:** Render generated pages via `pymupdf` (`dpi=120`) and inspect cover + representative step pages with `read_file` — confirm clean white-blended logo (no black/gray box), dashed borders only (zero click circles), legible zooms, intact bracketed placeholders, and exact `1 + ceil(steps/2)` page count.
- **Video:** Probe duration/size with `ffprobe`, extract 6 keyframes (`0.1s` through `end - 0.5s`), and inspect all 6 with `read_file` — confirm frame `0.1s` begins cleanly on the start page (zero login/seeding leak), visible cursor, correct theme/locale, and clean ending state.
