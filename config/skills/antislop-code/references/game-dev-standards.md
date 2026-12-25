# Game Development Production Standards (Mobile & Desktop)

> **Pattern Origin**: Absorbed from `hudagraph/app-quality` (`game-quality-standard`, MIT). Apply when building, reviewing, or auditing HTML5/Canvas/Phaser/Three.js/Unity/Godot games for mobile or desktop.

## 1. Game Loop, Framerate & Pause
- **Clamped `deltaTime` or Fixed Timestep**: Drive all motion, timers, and physics via clamped `deltaTime` (`Math.min(dt, 0.05)` seconds) or a fixed timestep (`1/60s`). Never use raw per-frame increments (`player.x += 5`) or `setInterval` game loops (prevents 2.4x speedup on 144Hz vs. 60Hz displays).
- **Separate `update(dt)` and `render()`**: Keep simulation logic separate from drawing inside `requestAnimationFrame` or the engine's native update lifecycle.
- **Mandatory Auto-Pause**: Pause gameplay and mute audio automatically on `visibilitychange`, `blur`, or app backgrounding; show an explicit resume overlay rather than resuming unannounced.

## 2. Cross-Platform Controls & Game Feel
- **Mobile Touch Ergonomics**: Size virtual controls (D-pad, joystick, action buttons) to at least `48x48px` inside natural thumb zones; apply `touch-action: none` and `user-select: none` on web canvases/controls; respect `env(safe-area-inset-*)` and support multi-touch for action games.
- **Desktop Keyboard & Viewport**: Support **both** `WASD` and Arrow keys by default; call `event.preventDefault()` on `Space` and Arrow keys during active gameplay to prevent browser scroll hijack; map `Esc`/`P` to pause and adapt HUD across `16:9`, `16:10`, and ultrawide ratios.
- **Complete Flow & Audio Unlock**: Implement `Main Menu -> Gameplay -> Pause -> Game Over -> <= 2-click Restart`. Provide immediate feedback (hitstop, flash, particles, subtle shake), an accessible Mute toggle, and unlock `AudioContext` only after the first user gesture.

## 3. Performance & Memory (8GB RAM / Mobile GPU Safe)
- **Object Pooling & Culling**: Recycle high-churn entities (bullets, particles, enemies, floating numbers) with object pooling or despawn them off-screen; avoid repeated allocations inside `update`/`render` that trigger GC stutter.
- **Preloading & Render Cap**: Preload core sprites, fonts, and audio behind a loading progress bar before gameplay starts; cap `devicePixelRatio` at `<= 2` (`Math.min(window.devicePixelRatio || 1, 2)`).
- **Clean Loops**: Remove all `console.log` calls from `update`/`render` loops; prefer modern compressed textures (WebP / atlases) and audio (OGG/MP3/AAC).

## 4. Save Safety, Anti-Cheat & Accessibility
- **Versioned Resilient Saves**: Store local saves (`localStorage`, `IndexedDB`, JSON) with a `schemaVersion`, wrapped in `try/catch` with safe fallback defaults when data is corrupted, tampered, or over quota.
- **Server-Authoritative Validation**: For online leaderboards, currencies, or multiplayer, validate scores, duration, signatures, and damage server-side. Never trust raw client-submitted results or embed server secrets in client bundles.
- **Colorblind-Safe Signals**: Differentiate enemies, pickups, and hazards using shape, icon, or pattern in addition to color.
