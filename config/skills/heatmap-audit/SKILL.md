---
name: heatmap-audit
description: "[Visual Attention & Saliency Audit] Predict visual-attention heatmaps and score AOI hierarchy, above-the-fold focus, and CTA visibility on URLs, screenshots, or PDF/CV documents using local OpenCV saliency heuristics (not real eye-tracking). DO NOT USE for general UI design/implementation or responsive/a11y audits (use antislop-ui)."
user-invocable: true
compatibility: Needs Python 3.9+ and internet access for remote URLs (requirements.txt; auto-uses installed Chromium/Edge; Windows Office COM or LibreOffice for .docx/.pptx).
---

# heatmap-audit

Predicts a visual-attention heatmap for a web page or document, overlays it on the original, and scores how well the layout directs attention to critical elements (CTA, headline, name, key facts).

**Honesty & Limits**: This is a heuristic saliency model (spectral residual, Lab colour contrast, Haar faces, scroll/reading priors) — NOT real eye-tracking or click data. Always label results as predicted, cite weak spots (dense text, dark themes, photo-heavy layouts, dark footers), and recommend validating with real tools (Hotjar, Microsoft Clarity) once live. Never bypass logins or anti-bot gates; ask for a screenshot instead.

`$SKILL_DIR` = `C:/Users/Luthfi/.gemini/config/skills/heatmap-audit` (use absolute paths when running scripts; run `pip install -r $SKILL_DIR/requirements.txt` only if a dependency is missing).

## Workflow

1. **Goal**: Infer the page/document goal (e.g., sign-ups, product sale, CV recruiter skim) and state your assumption in one line; ask only if genuinely ambiguous.
2. **Capture or Render** (`python -B` keeps `scripts/` free of `__pycache__`):
   - **Web (URL or local `.html`)**:
     ```powershell
     python -B $SKILL_DIR/scripts/capture.py <url> --out audit/desktop
     python -B $SKILL_DIR/scripts/capture.py <url> --out audit/mobile --mobile
     ```
   - **Document (`.pdf`, `.docx`, `.pptx`, images)**:
     ```powershell
     python -B $SKILL_DIR/scripts/render_doc.py <file> --out audit/doc --pages 1-2
     ```
     Audit page 1 by default for CVs (or pages 1-3 for long reports); `.docx`/`.pptx` auto-convert via LibreOffice or Read-Only Windows Office COM (macros disabled). For user screenshots, place at `audit/<name>/page.png` and create `aois.json` manually (`bbox = [x, y, w, h]`).
3. **Review AOIs (Mandatory)**: Inspect `page.png` + `aois.draft.json` and save reviewed `aois.json` (draft priorities are guesses). Set `priority`: `3` critical (2-4 items max; web must have one primary `"role": "cta", "priority": 3`, other buttons `secondary_cta`), `2` important, `1` supporting, `0` distractors (cookie banners, popups, promo bars, ads). Fix oversized boxes and remove noise.
4. **Predict & Score**:
   ```powershell
   python -B $SKILL_DIR/scripts/saliency.py audit/desktop/page.png --mode web --out audit/desktop
   python -B $SKILL_DIR/scripts/score.py audit/desktop --aois audit/desktop/aois.json
   ```
   Use `--mode doc` for documents (`score.py` auto-selects profile; `--fold auto` reads viewport height from `capture.json`).
5. **Visual Sanity Check**: Inspect `annotated_fold.png` (web) or `annotated.png` alongside `scores.json`. Fix wrong AOI boxes and re-run step 4; disclose if the heatmap looks implausible.
6. **Report**: Follow `references/report-template.md` and write in the user's language (`audit/<name>/report.md`). Include annotated image path(s), scores, 3-5 impact-ordered findings backed by `flags`/`scores.json` (`cta_cold`, `critical_cold`, `critical_below_fold`, `hierarchy_inversion`, `distractor_hot`, `unlabeled_hotspot`), concrete fixes, and the limitations note. Compare relative winners (or before/after deltas) rather than absolutizing raw scores.

## References (1-Hop)
- `references/rubric.md` — Read when reviewing AOI schemas, priority rules, metric formulas, flags, or model limitations.
- `references/report-template.md` — Read when formatting the final user-facing audit report and before/after delta tables.
