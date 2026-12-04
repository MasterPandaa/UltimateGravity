---
name: antislop-writing
description: "[Anti-Slop & Text Humanizer] Eliminates AI tropes, boilerplate, invisible Unicode/watermarks, and polishes UI/doc copy while preserving facts. Triggers on: humanize text, clean copy, remove AI slop, polish prose."
---

# Anti-Slop: Subtractive Quality Filter

Acts as a ruthless filter to eliminate lazy, predictable patterns typical of raw AI generation. For deep editorial writing, humanization workflows, and visual asset audits, read: **[references/anti-ai-slop-guide.md](references/anti-ai-slop-guide.md)**.

## Hard Gates: What Is Strictly Banned

### 1. UI & Visual Anti-Patterns
- **Multiple Hero Buttons**: Max 1 solid primary button per viewport; others must be outline/ghost (*One Hero, One Action*).
- **Pure Black on White & AI Purple**: Ban `#000000` on `#FFFFFF` (use `#0F172A`/`#18181B`) and generic `#8B5CF6` purple/pink glow.
- **Box-in-a-Box & Divider Clutter**: Ban cards inside cards with borders/shadows (use whitespace). Ban gratuitous `<hr>` borders.
- **Grayscale Hierarchy Failure**: Structure and data hierarchy must be 100% decipherable in monochrome before adding color.
- **Dead Buttons & Decorative Gradients**: All clickable elements must provide `:active`/`:focus` visual feedback. Decorative gradients without informational hierarchy purpose are banned.
- **Literal Visual Metaphors**: Ban brains with circuits for AI, lightbulbs for ideas, and fake bento-grids.
- **9-Pass UI Refactoring Pipeline**: When refactoring AI-generated screens, execute in strict sequential order: Spacing &rarr; Color &rarr; Icons &rarr; Copy &rarr; Type &rarr; Layout &rarr; Details &rarr; Visuals &rarr; Motion ([`references/anti-ai-slop-guide.md`](references/anti-ai-slop-guide.md)).

### 2. Copywriting & Text Slop
- **Two-Pass Prose Workflow** (see **[references/edit-library.md](references/edit-library.md)** for the 8-criteria rubric & before/after examples):
  1. **Pass 1 — Diagnosis & Fact-Lock**: Audit banned AI-isms and flat sentence lengths; lock immutable facts verbatim (numbers, dates, proper nouns, URLs, inline code); identify target audience and Voice Profile.
  2. **Pass 2 — Reconstruction & Gate**: Rewrite from diagnosis notes—preserve every locked fact, vary sentence rhythm (`CV >= 0.35`), swap abstract verbs for concrete actions, and cut template wrappers. Validate via `validate-prose.js`; loop back to Pass 2 if any gate fails.
- **3 Core Diagnostic Tests**:
  - *Topic-Swap Test*: If a paragraph fits another topic by changing 2 words, it is empty fluff—cut it.
  - *So What? Test*: Every claim must carry a tangible consequence or metric for the reader.
  - *Anti-Fence-Sitting*: Ban diplomatic cop-outs (*"depends on individual preference"*); take a firm conditional stance.
- **Banned AI-isms**: Ban "navigate the landscape", "tapestry", "digital era", "not just X but also Y", "delve", "beacon", "elevate", "in today's fast-paced world", "it is important to note that", and participle clause overloads (*"By leveraging X..."*).
- **Anti-Hallucinated Experience**: Never fabricate personal stories, quotes, or fake data. Use honest facts or `[FILL: verified project data]`.
- **Voice Profiles & Parser Boundaries**: Calibrate tone (Technical, Blunt, Professional, Casual) and strictly isolate code/frontmatter from prose refactoring ([`references/anti-ai-slop-guide.md`](references/anti-ai-slop-guide.md)).

### 3. Code Anti-Patterns
- **Narrative Commenting**: Ban comments merely restating code (`// increment count by 1`). Explain *why*, never *what*.
- **Premature Abstraction & TODO Stubs**: Ban `AbstractFactoryManagerProvider` and `// TODO: implement later` stubs.

## Delivery Verification Gate
Before claiming a deliverable complete, run the Anti-Slop Check:
- [ ] Passed Topic-Swap and "So What?" tests (no generic fluff or fence-sitting)
- [ ] No invented personal anecdotes or unverified metrics
- [ ] Single Focus: Exactly one dominant hero element and one primary action per viewport
- [ ] Visual Subtraction: No nested box-in-a-box or divider clutter
- [ ] Code comments explain *why*, never *what* (no fake TODO stubs)
- [ ] Prose files validated via `node C:\Users\Luthfi\.gemini\config\skills\antislop-writing\scripts\validate-prose.js` (facts intact, 0 banned AI-isms, bounded drift)
