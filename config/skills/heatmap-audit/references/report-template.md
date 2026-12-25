# Report template

Write in the user's language. Keep it short enough to read in two minutes. Replace everything in <angle brackets>.

```markdown
# Heatmap audit: <page / document name>

**Prediction, not real visitor data.** Estimated with a saliency model (see "Method"). Validate with real heatmaps once there is traffic.

**Goal assumed:** <one line: what the page/document must achieve and for whom>
**Overall: <score>/100 (<good|fair|poor>)**  ·  <desktop 1440x900 | mobile 390x844 | page N of M>

![Predicted attention - first screen](annotated_fold.png)   <!-- or annotated.png for documents -->
![Full page](annotated.png)                                   <!-- web pages taller than one screen -->

## Scores
| Metric | Score | What it means here |
|---|---|---|
| CTA visibility | <n> | <one short sentence with the AOI + percentile> |
| ... one row per metric present in scores.json ... |

## What stands out
1. **<finding title>** - <evidence: AOI, share %, percentile; compare to what should win>. <why it matters for the goal>
2. ...
(3-5 findings, highest impact first, each backed by numbers from scores.json)

## Fixes, in priority order
1. <specific change, e.g. "Make 'Start Free' the only filled button in the hero; remove the yellow promo bar above it">
2. ...

## Method and limits
Heuristic saliency (colour/contrast, spectral residual, faces) with a scroll/reading prior. AOIs and priorities were set by <reviewer> from the goal above. Weak on dense text, dark themes and photo-heavy layouts. Scores are relative indicators; compare versions rather than reading a single number as absolute.
```

Tips
- Lead with the one thing that most hurts the goal (usually: does the primary CTA / name / key fact win attention?).
- Quote the evidence ("Promo banner captures 35% of attention while primary CTA gets 0.0%, P56") instead of adjectives.
- If you changed AOIs after seeing the heatmap, say which and why.
- For a before/after test, add a delta column (new - old) to the score table.
