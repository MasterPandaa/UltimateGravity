# Anti-AI Slop: Concise Prose, Copy & Comment Quality Guide

> Core quality rules for prose, microcopy, documentation, and code comments. For transformation examples and the 8-Criteria Rubric, see [`edit-library.md`](edit-library.md).

## 1. Core Principles & Anti-Hallucination
- **Root Cause**: AI slop is writing made without specific editorial decisions. Test every draft against: (1) **Topic-Swap Test** (swapping 1-2 nouns fits another product -> delete/ground), (2) **"So What?" Test** (every claim needs concrete reader impact), and (3) **Real Reader Test**.
- **Anti-Hallucination**: STRICTLY PROHIBITED to invent fake anecdotes, quotes, benchmarks, or citations. Use verified user/project data or mark `[FILL: verified data]`. Never touch code blocks (` ``` `), frontmatter, CLI flags, or technical identifiers when editing in place.
- **No Unwanted Promises & Open-Decision Preservation (`HopLittleBunny/write-like-me`)**: Never turn an open statement (*"We haven't quoted maintenance yet"*) into an unrequested commitment (*"We'll quote separately"*), never soften explicit deadlines, and never present a fallback option as equal to the primary choice.
- **Conspicuous-Absence Voice Calibration (`marcusnelson/write-like-me-claude-skill`)**: When profiling a writer's voice from samples, record both recurring rhythms and common clichés/jargon consistently **absent** from their writing — with the *why* so adjacent tropes stay blocked.
- **Visual, Brand & Media Delegation (SSoT)**: Layout, contrast (`>= 4.5:1`), spacing, and UI refactoring belong strictly to **`/antislop-ui`**; logos/palettes to **`/mode-creative`**; raster images to **`/mode-creative`**; video/motion to **`/motion-design`**. Keep `/antislop-writing` strictly on prose, microcopy, and comment hygiene.

## 2. Two-Pass Diagnosis-to-Validation Gate (`validate-prose.js`)
1. **Pass 1 — Diagnosis & Fact-Lock**: Flag AI clichés and monotonous sentence cadence ($\text{CV} < 0.35$), lock all immutable facts (numbers, percentages, currencies, ISO dates, URLs, code symbols), and identify target voice (*Technical*, *Blunt*, *Professional*, or *Casual*).
2. **Pass 2 — Reconstruction**: Rewrite directly from diagnosis notes—preserve every locked fact verbatim, vary sentence cadence (mix 3-5 word punches with multi-clause sentences), and replace abstract hype with concrete outcomes.
3. **Pass 3 — 5-Gate Script Validation**:
   ```powershell
   node C:\Users\Luthfi\.gemini\config\skills\antislop-writing\scripts\validate-prose.js --before <src> --after <out> --clean --json
   ```
   Verify: zero lost locked facts, zero banned phrases/invisible Unicode, burstiness $\text{CV} \ge 0.35$, bounded drift, and zero repeated boilerplate phrases (`redundancyCheck`). Loop back to Pass 2 on failure.

## 3. Anti-First-Choice Invariant & Moves Ledger
- **Anti-First-Choice Invariant**: Explicitly recognize the model's top-1 statistical default (generic opener, predictable triad, bland template) and diverge toward domain-specific specificity.
- **Moves Ledger**: Track the creative/rhetorical device used in the current deliverable so counter-slop techniques (e.g., blunt short sentences or brutalist phrasing) do not turn into a repetitive new tic.

## 4. 23 Expanded AI Writing Tells & Indonesian Guardrails
- **Openers & Suspense**: Chatbot openers (*"Great question!"*, *"Certainly!"*), teaser reveals (*"Plot twist:"*), scene-setting hypotheticals (*"Picture this:"*), faux-intimate address, audience sweeps, straw-man setups.
- **Syntax & Vocabulary**: Banned AI clichés (*delve, tapestry, beacon, unlock, elevate, realm, game-changer, seamlessly, robust, harness, foster, bespoke, holistic*), copula avoidance, vague quantifiers, nominalized verbs, deferred subjects, self-answered questions, participial tack-ons, anaphora stacks, escalation tails, compulsive rule-of-three, repeated em-dashes (`—`).
- **Closers & Formatting**: Mic-drop closers, summary echoes, reflexive concessions, knowledge-cutoff disclaimers, colon-reveal headings, template section names, bullets standing in for prose arguments, exclamation stacking, line-per-sentence posts.
- **Indonesian Anti-Calque & Reduplication Guard**: Avoid stiff English calques and openers like *"Konsekuensinya,"* or *"Sedangkan,"* where direct flow works. When stripping em-dashes (`—`), **never remove ASCII hyphens (`-`) inside Indonesian reduplicated words** (`terus-menerus`, `masing-masing`).
- **Expanded Anti-Slop Tells (`antislop-copywriting`)**: Flag and rewrite *Actorless Passive* (*"The issue was resolved"* with no owner), *Inanimate Subject + Human Verb* (*"The dashboard understands your needs"*), *Negative Parallelism / Tailing Negations* (*"It's not X, it's Y"*), *Fake-Candid Openers* (*"Let's be honest,"*), *Signposting Announcements* (*"In this section, we will explore..."*), *Synonym Cycling* (rotating labels for the same noun in consecutive sentences), *False Ranges* (*"from startups to Fortune 500s"* with no verified span), and *Boldface Overuse / Inline-Header Lists* (`**Label:** boilerplate sentence` walls).

## 5. UI Copy & Code Comment Hygiene
- **UI Microcopy**: Zero fake brand/user entities, zero decorative uppercase eyebrows (`FEATURES // 01`) or arbitrary numbering, zero botsplaining (*"Click the button above..."*), zero unwired status badges (`"LIVE"`), benefit-led headings without em-dashes, and concrete post-click CTAs.
- **Code Comments**: Ban ASCII separator banners, obvious syntax echoes (`// Fetch user`), step numbering (`// Step 1`), vague `// TODO` stubs, JSDoc type echoes, and decorative emojis. Comment only the non-obvious **why**, safety invariants, or issue/CVE links.

## 6. Information Deduplication & Channel-Function Fit
- **One Fact, One Home**: Assign each personal or product fact (education/GPA, location, availability, relocation, tagline) to one canonical slot per page or document. Never echo the same clause across adjacent UI slots (hero badge, bio, key-facts cards, contact intro, footer, README table).
- **Positioning Focus**: Cap headline/role titles to `<= 3` evidence-backed core pillars; keep secondary domains in bio, skills, or project sections so profiles never read as unfocused generalist lists.
- **Bilingual Loanword Guard**: In Indonesian technical prose, retain widely used absorbed English terms (`workflow`, `full-stack`, `staging`, `regression testing`, `remote`, `pipeline`) instead of stiff literal translations.
- **Platform-Function Matrix**:
  | Platform | Primary Reader | Include | Omit / Keep Minimal |
  | --- | --- | --- | --- |
  | **LinkedIn** | Recruiters, HR, ATS | Full education/GPA, availability/mobility, structured experience, 2–4 ATS soft skills | Raw repo internals, code-level noise |
  | **GitHub** | Developers, Tech Leads | Inspectable code, architecture, tooling, concise city-only location, production track record | University/GPA filler, generic soft-skill lists, repetitive hiring banners |
  | **Portfolio** | Clients, Hiring Managers | Sharp T-shaped positioning (`<= 3` pillars), scannable bio, proof-driven projects (*show, don't tell*) | Duplicate hero cards already covered in Career/Contact, raw soft-skill buzzword lists |
