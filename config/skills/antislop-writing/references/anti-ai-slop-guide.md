# Anti-AI Slop: Concise Prose, Copy & Comment Quality Guide

> Core quality rules for prose, microcopy, documentation, and code comments. For transformation examples and the 8-Criteria Rubric, see [`edit-library.md`](edit-library.md).

## 1. Core Principles & Anti-Hallucination
- **Root Cause**: AI slop is writing made without specific editorial decisions. Test every draft against: (1) **Topic-Swap Test** (swapping 1-2 nouns fits another product -> delete/ground), (2) **"So What?" Test** (every claim needs concrete reader impact), and (3) **Real Reader Test**.
- **Anti-Hallucination**: STRICTLY PROHIBITED to invent fake anecdotes, quotes, benchmarks, or citations. Use verified user/project data or mark `[FILL: verified data]`. Never touch code blocks (` ``` `), frontmatter, CLI flags, or technical identifiers when editing in place.
- **Visual, Brand & Media Delegation (SSoT)**: Layout, contrast (`>= 4.5:1`), spacing, and UI refactoring belong strictly to **`/antislop-ui`**; logos/palettes to **`/brandkit`**; raster images to **`/image-craft`**; video/motion to **`/motion-design`**. Keep `/antislop-writing` strictly on prose, microcopy, and comment hygiene.

## 2. Two-Pass Diagnosis-to-Validation Gate (`validate-prose.js`)
1. **Pass 1 — Diagnosis & Fact-Lock**: Flag AI clichés and monotonous sentence cadence ($\text{CV} < 0.35$), lock all immutable facts (numbers, percentages, currencies, ISO dates, URLs, code symbols), and identify target voice (*Technical*, *Blunt*, *Professional*, or *Casual*).
2. **Pass 2 — Reconstruction**: Rewrite directly from diagnosis notes—preserve every locked fact verbatim, vary sentence cadence (mix 3-5 word punches with multi-clause sentences), and replace abstract hype with concrete outcomes.
3. **Pass 3 — 4-Gate Script Validation**:
   ```powershell
   node C:\Users\Luthfi\.gemini\config\skills\antislop-writing\scripts\validate-prose.js --before <src> --after <out> --clean --json
   ```
   Verify: zero lost locked facts, zero banned phrases/invisible Unicode, burstiness $\text{CV} \ge 0.35$, and bounded drift. Loop back to Pass 2 on failure.

## 3. Anti-First-Choice Invariant & Moves Ledger
- **Anti-First-Choice Invariant**: Explicitly recognize the model's top-1 statistical default (generic opener, predictable triad, bland template) and diverge toward domain-specific specificity.
- **Moves Ledger**: Track the creative/rhetorical device used in the current deliverable so counter-slop techniques (e.g., blunt short sentences or brutalist phrasing) do not turn into a repetitive new tic.

## 4. 23 Expanded AI Writing Tells & Indonesian Guardrails
- **Openers & Suspense**: Chatbot openers (*"Great question!"*, *"Certainly!"*), teaser reveals (*"Plot twist:"*), scene-setting hypotheticals (*"Picture this:"*), faux-intimate address, audience sweeps, straw-man setups.
- **Syntax & Vocabulary**: Banned AI clichés (*delve, tapestry, beacon, unlock, elevate, realm, game-changer, seamlessly, robust, harness, foster, bespoke, holistic*), copula avoidance, vague quantifiers, nominalized verbs, deferred subjects, self-answered questions, participial tack-ons, anaphora stacks, escalation tails, compulsive rule-of-three, repeated em-dashes (`—`).
- **Closers & Formatting**: Mic-drop closers, summary echoes, reflexive concessions, knowledge-cutoff disclaimers, colon-reveal headings, template section names, bullets standing in for prose arguments, exclamation stacking, line-per-sentence posts.
- **Indonesian Anti-Calque & Reduplication Guard**: Avoid stiff English calques and openers like *"Konsekuensinya,"* or *"Sedangkan,"* where direct flow works. When stripping em-dashes (`—`), **never remove ASCII hyphens (`-`) inside Indonesian reduplicated words** (`terus-menerus`, `masing-masing`).

## 5. UI Copy & Code Comment Hygiene
- **UI Microcopy**: Zero fake brand/user entities, zero decorative uppercase eyebrows (`FEATURES // 01`) or arbitrary numbering, zero botsplaining (*"Click the button above..."*), zero unwired status badges (`"LIVE"`), benefit-led headings without em-dashes, and concrete post-click CTAs.
- **Code Comments**: Ban ASCII separator banners, obvious syntax echoes (`// Fetch user`), step numbering (`// Step 1`), vague `// TODO` stubs, JSDoc type echoes, and decorative emojis. Comment only the non-obvious **why**, safety invariants, or issue/CVE links.
