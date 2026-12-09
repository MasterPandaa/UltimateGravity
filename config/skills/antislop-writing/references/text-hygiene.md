# Text Hygiene, Watermark Sanitization & Voice Preservation

> Concise operational guide for Unicode/watermark cleanup and authorized prose polishing. For AI-slop pattern catalogs and the 8-Criteria Rubric, see [`anti-ai-slop-guide.md`](anti-ai-slop-guide.md) and [`edit-library.md`](edit-library.md).

## 1. Authorized Scope & Honest Claims
- Process only text the user owns or is authorized to edit; preserve all required academic, legal, platform, and regulatory disclosures.
- **No Detector-Evasion Guarantees**: Automated AI-text detectors are uncalibrated proxies. Report measurable text changes honestly (e.g., removed invisible codepoints, varied sentence cadence); never claim a rewrite "proves human authorship" or "bypasses detectors."

## 2. Deterministic Unicode & Watermark Sanitization
- Strip invisible tracking/formatting characters (`U+200B`–`U+200D`, `U+FEFF`, `U+2060`, tag characters `U+E0001`–`U+E007F`, soft hyphens, exotic non-breaking spaces) and stray bidi controls unless required by RTL scripts or emoji joining sequences.
- Run deterministic cleanup and fact-lock checks via:
  ```powershell
  node C:\Users\Luthfi\.gemini\config\skills\antislop-writing\scripts\validate-prose.js --before <src> --after <out> --clean --json
  ```
- Protect non-prose spans byte-for-byte: fenced/inline code, CLI commands, file paths, URLs, citations, YAML frontmatter, and verbatim quotes.

## 3. Voice Preservation
- Keep the author's stance, domain terminology, regional spelling, and genuine technical edge. Never impersonate a named third-party writer or fabricate personal anecdotes/metrics (`[FILL: verified data]` if missing).
