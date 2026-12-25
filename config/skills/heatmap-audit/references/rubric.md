# Rubric, formulas and file formats

All scores are 0-100 heuristics built on one model output: a probability map **P** (sums to 1) of where attention lands, computed by `scripts/saliency.py`.

## The attention model (what `saliency.py` does)
1. Image is resized to 720 px wide.
2. `S = 0.40 * spectral_residual + 0.45 * centre_surround_colour_contrast (+ 0.15 * faces)`.
3. Gaussian blur (~3% of width) to mimic the spread of a fixation.
4. Multiply by a viewing prior, then normalise to sum 1:
   - **web**: attention fades with scroll. Weight 1.0 at the top of the page, 0.75 at the fold (viewport height), then decays towards ~0.11 further down. Mild left/centre bias.
   - **doc**: top-left reading bias (weight 1 at the top-left, ~0.35 at the bottom-right).

The model has no notion of meaning; it sees contrast and novelty. Text is only "salient" as visual texture/size. That is why the agent's AOI labelling matters.

## AOI file (`aois.json`)
```json
{"aois": [
  {"id": "hero-cta", "label": "Start Free", "role": "cta", "priority": 3, "bbox": [120, 540, 220, 56]}
]}
```
`bbox` = `[x, y, width, height]` in pixels of the original `page.png`.
Roles used by the scripts: `cta` (primary, priority 3), `secondary_cta`, `headline`, `heading`, `title`, `body`, `nav`, `logo`, `form`, `image`, `price`, `social_proof`, `footer`, `distractor`, `other`. Only `cta`+priority 3 and priority values change the maths; other roles are descriptive.
Priority: 3 critical, 2 important, 1 supporting, 0 should not attract attention.

## Per-AOI numbers
- `share`: fraction of all predicted attention inside the box.
- `lift`: share divided by the box's share of page area (>1 = hotter than average per pixel).
- `percentile`: the box's mean attention density compared with every pixel of the page (web) or of the content area (doc; bounding box of all AOIs, so blank margins don't inflate it). "P90" = hotter than 90% of the page.

## Metrics
| key | profile | formula |
|---|---|---|
| `cta_visibility` | web | percentile of the best AOI with role `cta` and priority 3 |
| `critical_prominence` | both | mean percentile of all priority-3 AOIs |
| `hierarchy` | both | Spearman correlation between priority and percentile over all AOIs, mapped to 0-100 as `(rho+1)*50`. Needs >=4 AOIs with >=2 distinct priorities |
| `focus` | both | share of attention in the hottest 10% of pixels (first viewport for web, whole content for doc): `clamp((top10 - 0.15) / 0.40) * 100`. Measures how concentrated attention is, not whether it is on the right thing |
| `above_fold` | web | % of priority-3 AOIs whose top edge is inside the first viewport |
| `distraction` | both | `100 * (1 - clamp(share_of_priority_0_AOIs / 0.20))`. Only scored if you labelled priority-0 AOIs |

Metrics without enough input (no CTA, no distractors, too few AOIs) are omitted and the weights renormalise.

**Weights** - web: CTA 0.25, hierarchy 0.20, critical 0.15, above-fold 0.15, distraction 0.15, focus 0.10. doc: hierarchy 0.35, critical 0.30, distraction 0.20, focus 0.15.

**Bands**: >=80 good, 60-79 fair, <60 poor. These thresholds and the constants above were set by hand on a small set of test pages and are not validated against real eye-tracking data.

## Flags (machine-readable findings)
`cta_cold` (best primary CTA < P60), `critical_cold` (priority-3 AOI < P50), `critical_below_fold`, `hierarchy_inversion` (a lower-priority AOI is >20 percentile points hotter than a higher-priority one; top 5 by gap), `distractor_hot` (priority-0 AOI > P70), `unlabeled_hotspot` (a top-8 hotspot with <30% covered by any AOI).

## Known limitations
- Heuristic, not a trained eye-tracking network; no task/intent modelling.
- Dense text, dark themes, photo-heavy pages and large dark footers can mislead it.
- Dynamic content (carousels, videos, hover states, sticky headers inside a full-page screenshot) is captured as one static frame.
- Full-page screenshots are capped at 12000 px tall by default (`--max-height`).
- The percentile of tiny AOIs (thin links) is noisy.
