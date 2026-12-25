
# FFmpeg Toolkit: Local High-Performance Media Processing

Provides deterministic, offline audio and video manipulation via local `ffmpeg` commands in Windows PowerShell. Eliminates cloud video upload delays and protects confidential company media assets (such as internal Mazda test recordings).

## 1. High-Frequency Video Recipes

### 1. Web Hero Video Compression (Under 5MB Target)
```powershell
ffmpeg -i input.mp4 -vcodec libx264 -crf 26 -preset slow -an -movflags +faststart output_hero.mp4
```
*Note: `-an` removes audio channel for mute autoplay hero backgrounds; `+faststart` enables progressive download in web browsers.*

### 2. Trim Bug Evidence Video (QA Mazda Workflow)
```powershell
# Extract exact 10-second failure sequence from 00:01:20 to 00:01:30
ffmpeg -ss 00:01:20 -to 00:01:30 -i full_recording.mp4 -c copy bug_reproduction_clip.mp4
```

### 3. Convert Video to High-Quality Web GIF / WebP
```powershell
ffmpeg -ss 00:00:02 -t 5 -i input.mp4 -vf "fps=15,scale=640:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" -loop 0 bug_evidence.gif
```

### 4. Extract Still Frame for Thumbnail or Bug Report Screenshot
```powershell
ffmpeg -ss 00:00:05 -i input.mp4 -vframes 1 -q:v 2 snapshot.png
```

## 2. Audio Normalization Recipe
```powershell
ffmpeg -i podcast_draft.wav -af "loudnorm=I=-16:LRA=11:TP=-1.5" -c:a libmp3lame -q:a 2 normalized_audio.mp3
```

## 3. Pre-Flight Checklist
- [ ] Output directory exists prior to executing command.
- [ ] Source video path is properly quoted to handle spaces (`"C:\path with spaces\video.mp4"`).
- [ ] Codec selected matches target platform (`libx264` for universal web compatibility; `libvpx-vp9` for WebM).

## 4. Dual Post-Export Verification
- [ ] **Measurement Check**: Verify clean container decode (`ffprobe`), exact target duration, A/V sync alignment, and loudness/peak headroom (`loudnorm` / `volumedetect`).
- [ ] **Decoded Frame Inspection**: Extract and visually inspect decoded frames from the final exported file at the first frame, last frame, cut joins, and fastest motion peaks.
- [ ] **Honest Media Reporting**: Explicitly distinguish measured telemetry from directly heard audio.

## 5. Canonical FFmpeg Chain Order & Delivery Discipline

> **Pattern Origin**: Absorbed from `kajisho5/ffmpeg-skill` (MIT).

- **Canonical Processing Order**: Execute multi-step transforms in strict sequence: `colour -> cut -> join -> silence -> fit -> caption/overlay -> sync -> audio -> loudness -> export` (prevents clipping loudness after cuts or burning captions before reframe/crop).
- **Probe-Before-Plan & Lossless-First**: Run `ffprobe` before planning multi-step/delivery pipelines so dimensions, fps, duration, and codecs come from real measurements; prefer lossless stream copy (`-c copy`) whenever cuts, remuxes, or audio-only swaps require no re-encode.
- **One-Shot Simple Edit vs. Verified Platform Delivery**: Keep single routine edits (cut, resize, speed, format) to one focused command without redundant ceremony; require full `ffprobe` + loudness (`LUFS`) + decoded-frame verification on multi-step or platform deliveries.
- **Still-Frame & Contact-Sheet Preview Before Full Encode**: For animation or motion renders on 8GB RAM hosts, render a single keyframe still or multi-frame contact sheet first to verify typography, framing, and timing before committing CPU/RAM to a full MP4 encode.
- **Audio Mix Hygiene** (*from `staryone/motlab`*): Check mono collapse (phase cancellation), seamless loop boundaries (zero clicks/pops at seam), and voice-over masking (duck music beds beneath speech) before signing off final audio mixes.
- **Incremental Scene Re-Render**: On multi-scene motion timelines on 8GB RAM hosts, cache rendered segments and re-render only modified scenes before final stream-copy concatenation instead of rebuilding the entire video from frame 0.
- **Label-Anchored Beat Sheet & Numeric Motion Checks** (*from `lefinehq/nakkash`*): Anchor multi-beat motion timelines to named beat labels (`punch`, `body`, `end`) rather than scattered hardcoded timestamps; treat photosensitive `flash` and stalled `pin` checks as non-overridable hard failures, while requiring any deliberate creative deviation (`offscreen`, `overlap`, low `contrast`) to be marked explicitly as `intended`.
