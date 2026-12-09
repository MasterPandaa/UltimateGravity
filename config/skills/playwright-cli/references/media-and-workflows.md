# Video Recording, Screenshots & Common Workflows

## 1. Screenshots & Video Capture
```powershell
playwright-cli screenshot --filename=.\artifacts\desktop-after.png
playwright-cli screenshot --full --filename=.\artifacts\fullpage.png
playwright-cli video-start
# ... execute user journey ...
playwright-cli video-stop --filename=.\artifacts\flow.webm
```
Convert `.webm` to `.mp4` or `.gif` via serial `ffmpeg` recipes (`/motion-design`) when attaching to PRs or inspecting frames.

## 2. Common Verification Workflows
- **Responsive + Zoom Check**: `resize 1440 900` -> `snapshot` / `screenshot`, then `resize 390 844` -> check horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
- **4-State UI Sweep**: Use `route` mocks or test accounts to capture `Loading`, `Empty`, `Error`, and `Success` states plus keyboard `Tab` focus-visible navigation.
- **PR Evidence**: Save screenshots under the conversation artifact directory or temporary scratch (never leave untracked `.png`/`.webm` files inside source directories).
