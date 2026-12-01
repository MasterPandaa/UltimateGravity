# Android platform

For native Android apps: Jetpack Compose, Android Views, React Native, Expo, Flutter shipping to Android hardware.

On native, the visitor mode narrows what expression may override. Material Design 3 governs structure, navigation, and interaction in every mode; brand expresses through Material's theming (color roles, type scale, shape, motion). A Material-everywhere cross-platform app that also ships to iPhone still owes iOS its OS guarantees on that hardware: safe-area insets, Reduce Motion, edge-swipe back.

## The Android slop test

Would a fluent Android user trust this app, or trip on off-spec components? The most common tell is an iOS app wearing Android's skin: a bottom-only navigation copied from iPhone, a back arrow that ignores the system Back gesture, Cupertino-shaped switches and dialogs. Material 3 is the rulebook; follow its components and theme the brand through it.

## Layout & structure

- **Material navigation, matched to size.** Navigation bar (bottom, 3–5 destinations) on compact width; navigation rail or drawer on expanded width. Never ship a phone bottom-bar untouched on a tablet.
- **System Back always works.** Honor the predictive Back gesture and Back button; never trap the user or hijack the gesture.
- **Edge-to-edge with window insets.** Apply the status bar, navigation bar, display cutout, and IME insets so content never hides behind system bars or the keyboard.
- **Top app bar for screen context**; pair with a FAB when the screen has a single primary action.

## Touch targets

- **48×48 dp minimum** for every touch target, with at least 8 dp between them.

## Typography

- **Material type scale.** Display, Headline, Title, Body, Label roles (large/medium/small each). Map text to roles; never hand-pick sizes per screen.
- **Roboto is the system face**; theme a brand face in through the type scale, keeping body, labels, and controls legible and consistent.
- **sp units, never fixed px**, so type follows the system font-size setting.

## Color & theming

- **Material color roles** (primary, on-primary, surface, surface-variant, secondary-container, outline, error). Role tokens resolve light/dark and contrast variants automatically; raw hex breaks there.
- **Dynamic Color (Material You)** where it fits: derive the scheme from the user's wallpaper on Android 12+, with a static fallback.
- **Dark theme is a first-class scheme.** Design and test it; never a quick invert.
- **Tonal elevation.** Convey elevation through the standard surface tonal levels (plus shadow where appropriate); no arbitrary drop shadows.

## Components & motion

- **Material components.** Buttons (filled / tonal / outlined / text), FAB, switches, chips, snackbars, bottom sheets, Material dialogs, navigation bar/rail/drawer. Never port iOS controls or invent equivalents.
- **One FAB, one primary action.** Never stack FABs or spend one on a secondary task.
- **Snackbars for transient feedback** (actionable when useful, never a toast for that); dialogs only for decisions that must interrupt.
- **Material motion patterns.** Container transform, shared-axis, fade-through, with standard easing and durations; honor the system Remove animations setting with a crossfade or instant cut.

## Verifying the build

- **Screenshots come from the emulator or a connected device, never a browser.** Build and install, then capture with `adb exec-out screencap -p > <path>` (pick a device with `adb -s <serial>` when several are attached). Capture every device class the app ships to, at least one phone and, when tablets are a target, one tablet, and write the files where the review flow expects them.
- **Dark theme and font scale belong in the pass.** `adb shell cmd uimode night yes` flips the theme; `adb shell settings put system font_scale 1.3` (read both settings first with `adb shell cmd uimode night` and `adb shell settings get system font_scale`, and restore them after) catches the clipped labels a fixed layout hides; with several targets attached, the capture's `-s <serial>` goes on these commands too.
- **Emulators give breadth; gestures, refresh rates, and performance need hardware.** Say which one produced the evidence.

## Material 3 Expressive (M3E) & Source Contract

- **Source Contract (Zero Fabricated Specs):** Every token, `dp` geometry, and spring parameter cited as Material 3 must come from verified M3 specs or the target's installed `androidx.compose.material3` artifacts. When a value is not published by M3 (e.g., stagger delays, per-component choreography timings, or reduce-motion scheme-swap rules), explicitly split it as `From M3:` vs `Design decision (not in M3):`.
- **Platform Parity & Opt-In Guard:** Verify symbol availability, `@OptIn` annotations, and library versions (`material3` `1.5.0+` vs alpha) in the active module before using Expressive APIs. Wear OS (`androidx.wear.compose:compose-material3`), Compose Multiplatform, and Material Web do not share 1:1 Android Expressive parity — check the target platform instead of porting Compose phone APIs blindly. Keep solid themed surfaces (no glassmorphism, blur, glow, or nested cards).
- **Motion Physics (Spatial vs. Effects):**
  - **Spatial springs** (position, size, rotation, corner radius): Expressive default `damping = 0.8, stiffness = 380` (fast `0.6 / 800`, slow `0.8 / 200`); Standard default `damping = 0.9, stiffness = 700` (fast `0.9 / 1400`, slow `0.9 / 300`).
  - **Effects springs** (color, opacity): **always `damping = 1.0`** across both schemes (zero overshoot; default `1600`, fast `3800`, slow `800`). Never apply a bouncy spatial spring to color/opacity.
- **10-Step Corner Scale & Concentric Nesting:** `0 / 4 / 8 / 12 / 16 / 20 / 28 / 32 / 48 / full` (`20dp`, `32dp`, `48dp` added in Expressive). Always derive nested radii via `inner_radius = max(0, outer_radius - padding)` — never reuse the parent's corner radius. Reserve abstract `MaterialShapes` for visual/decorative elements (1–2 hero moments per product), never text-heavy containers.
- **Emphasized Typography & Contrast:** Use `md.sys.typescale.emphasized.*` (identical size/line-height, heavier weight and tighter tracking) selectively for primary actions, selected items, and headlines. Enforce contrast minimums (`3:1` large text, `4.5:1` small text; High contrast `7:1` on card content, not container).
