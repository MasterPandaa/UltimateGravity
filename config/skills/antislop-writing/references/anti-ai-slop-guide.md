# Anti-AI Slop: Comprehensive Quality Control & Humanization Guide

Authoritative guidelines for detecting, editing, and eliminating generic low-grade synthetic artifacts (*AI Slop*) across technical prose, copywriting, visual design, and multimedia.

Core objective: Deliver deliverables that feel crafted by someone with domain mastery, empathy for readers, and the courage to make specific editorial decisions. Stripping surface artifacts alone is insufficient; prose free of em dashes that remains hollow in substance is still slop.

---

## 🧭 Core Principles

Slop originates from a single root cause: **output generated without specific decisions**. LLM models naturally default to words, structures, and viewpoints that are safest, most generic, and minimize risk. The result appears polished but can be transposed onto any arbitrary topic without modification.

Measure quality through **3 Absolute Diagnostic Tests**:

1. **Topic-Swap Test**: Can this paragraph be transplanted to another topic merely by swapping 1–2 keywords? If yes, it is pure fluff.
2. **"So What?" Test**: After every claim, demand the practical impact or consequence for the reader. If none exists, delete or ground it with facts.
3. **Real Reader Test**: Who is reading, what baseline do they possess, and what concrete capability do they need after reading?

*Density Principle*: Surface markers (em dashes, formal transitions) are symptoms. Human authors also utilize them. Gauge slop by **cluster density and co-occurrence**, avoiding rigid mechanical purges.

---

## 🛠️ Operational Workflows

### Mode A: Editing Existing Content
1. **Read Comprehensively First**: Determine objective, reader profile, and appropriate tonal register.
2. **Diagnosis**: Identify cliché patterns and classify severity (Critical $\to$ Moderate $\to$ Minor).
3. **Refactor from Core to Surface**: Substance first $\to$ paragraph structure $\to$ sentence rhythm $\to$ vocabulary and punctuation last. Swapping synonyms without strengthening substance merely masks hollowness.
4. **Verification**: Run the Section 6 checklist, followed by the read-aloud test.
5. **Report**: Summarize specific modifications and highlight sections requiring real user data inputs.

### Mode B: Drafting from Scratch
1. **Define One Core Thesis**: Formulate a central claim and identify who might reasonably disagree. If no reasonable professional could disagree, the claim is too bland.
2. **Gather Concrete Facts**: Measured numbers, named tools/methods, real case studies. If unavailable, query the user or place explicit placeholders: `[FILL: verified project data]`.
3. **Write Directly to the Point**: Strip introductory throat-clearing, applying Mode A to internal drafts.

### Mode C: Visual Design, Brand & Motion Delegation (SSoT)
Visual layout, typography scale, contrast (`>= 4.5:1`, no `#000000`), spacing, 9-Pass UI refactoring, logos/palettes, and motion choreography are owned canonically by **`/antislop-ui`**, **`/brandkit`**, and **`/motion-design`**. Keep `/antislop-writing` strictly focused on prose, microcopy, documentation, and comment hygiene.

---

## ⚠️ Anti-Hallucination & Provenance Invariants

- **STRICTLY PROHIBITED TO INVENT FAKE ANECDOTES, EXPERIENCES, QUOTES, OR DATA**:
  Instructions to *"inject personal experience"* mean eliciting real material from the user, **NEVER fabricating it**. Inventing fictional case studies is reputation-destroying slop. If verified data is missing, author an objective factual analysis or insert `[FILL: ...]`.
- **Preserve Facts, Meaning, and User Voice**: Editing never means imposing arbitrary personal taste. Respect established brand voices.
- **Do Not Substitute New Tics**: Replacing every em dash with a comma or every "However," with "Yet," merely establishes a new predictable pattern. Vary syntactic solutions.
- **Do Not Sacrifice Precision for Casualness**: Technical, architectural, and legal documentation demands precise terminology; eliminate semantic hollowness, not technical accuracy.
- **Do Not Promise AI Detector Bypasses**: Heuristic AI detectors are brittle and frequently penalize educated human prose. Focus entirely on authentic human substance.

---

## 1. Text Patterns & Linguistic Diagnostics

### 1.1 Punctuation & Connectives
| Cliché Pattern | Slop Example | Humanized Alternative |
|---|---|---|
| **Repeated Em Dashes (—)** | *"The core feature—which was engineered for speed—delivers..."* | Split into two sentences, or use commas/parentheses sparingly. |
| **Bold Lead-In + Colon on Every Bullet** | *"**Efficiency:** This system enables..."* | Convert into a flowing narrative paragraph; reserve bullet lists for sequential actions. |
| **Formal Paragraph-Initial Transitions** | *"However,", "Furthermore,", "Consequently,", "Overall,"* | Omit transitions when logical flow between paragraphs is self-evident. Begin with sentence subject. |
| **Throat-Clearing Openers** | *"It is important to remember that...", "It should be noted that..."* | Delete opener; state the core claim directly. |

### 1.2 Rhythm & Sentence Structure (*Burstiness*)
- **Monotonous Cadence**: Every sentence spans 15–20 words. Mix ultra-short sentences (3–5 words for punch) with nuanced multi-clause observations.
- **Compulsive Rule of Three**: Tacking on three adjectives to every noun (*"fast, efficient, and reliable"*). Select the single most accurate descriptor supported by evidence.
- **Participle Clause Overload**: Opening sentences with dangling participle phrases (*"By leveraging X, users can now..."*, *"Utilizing Y, developers achieve..."*). State the actor and direct action immediately.
- **Formulaic Colon Titles**: Cliché subtitles (*"The Power of X: Why Y is Transforming Z"*). Replace with direct, descriptive headings.
- **Sycophantic Hedging**: *"While there are valid arguments on both sides, it could arguably be suggested that..."*. State the concrete engineering condition directly.
- **Theatrical False Negation**: *"This is not just about X; it is about Y."* Limit to once per document if the contrast imparts real information; otherwise, state Y directly.
- **Sententious Concluding One-Liners**: Ending every paragraph with a pseudo-philosophical aphorism. Remove it; readers already grasp the point.
- **Stale Rhetorical Inquiries**: *"Have you ever wondered...?"* Delete and begin directly with the answer.

### 1.3 Cliché Vocabulary (*AI-isms*)
- **Banned Clichés**: *Delve, tapestry, testament, beacon, symphony, unlock, elevate, realm, game-changer, in today's fast-paced digital world, it's worth noting, foster, bespoke, multifaceted, paradigm shift, holistic synergy, navigate the landscape, burgeoning, underscore, vital, robust, pivotal, seamlessly, harness, powerhouse, indispensable.*
- **Remediation**: Do not replace with another hollow synonym. State measurable facts: replace *"significantly enhanced operational velocity"* with *"reduced reconciliation runs from 2 hours to 15 minutes"*.

### 1.4 Chatbot Conversational Leaks
Strip public artifacts of: conversational praise (*"Great question!"*), sycophantic closings (*"I hope this helps! Feel free to ask if you need more details"*), echoing requests before answering, and excessive emoji banners.

---

## 2. Content Structure & Information Density

| Symptom | Why It Is Slop | Production Remedy |
|---|---|---|
| **Long but Hollow** | Rephrasing the same point 5 times without new technical facts. | Count unique insights. Consolidate repetition, add measurable steps. 300 dense words outperform 1,500 bland words. |
| **Dictionary Definition Intro** | Delaying core insights with *"In the modern technological landscape..."*. | Delete the first 2 paragraphs; open immediately on the core finding or failure mode. |
| **Authoritative without Citations** | Supreme confidence backed by hallucinated statistics. | Cite verifiable sources and publication years, or state uncertainty honestly. |
| **Over-Structured Templates** | Rigid pattern: Generic Intro $\to$ H2 $\to$ Bold Bullets $\to$ Cliché Conclusion. | Allow substance to dictate form. Not every short memo requires nested headings or summaries. |
| **Extreme Fence-Sitting** | *"Ultimately, the best choice depends on each team's unique preferences."* | Take an engineering stance conditioned on boundaries: *"For teams < 10, adopt A; beyond that, adopt B because..."* |
| **Absence of Battle Scars** | Lacks concrete failure modes proving the author ever shipped the system. | Query specific edge-case realities from the user (outage post-mortems, crash signatures). |

### Diagnostic Severity Tiers
- **Critical (Must Fix First)**: Fabricated facts/quotes, hollow filler, untruthful claims, conceptual errors.
- **Moderate**: Rigid boilerplate templates, fence-sitting neutrality, generic intros, absence of concrete code/examples.
- **Minor (Final Polish)**: Em dashes, formal connectives, monotonous sentence length.

---

## 3. Visual, Brand & Media Delegation (SSoT)
- **UI Visual Craft, Typography, Contrast, Spacing & 9-Pass Refactoring**: Delegated strictly to **`/antislop-ui`** (`antislop-ui/reference/craft-floor.md`, `antislop-ui/reference/optical-interface-craft.md`, `antislop-ui/reference/audit.md`).
- **Logos, Illustrations & OKLCH Palettes**: Delegated strictly to **`/brandkit`** (`brandkit/references/logo-svg-craft.md`, `brandkit/references/color-palette-oklch.md`).
- **Video, Audio & Motion Physics**: Delegated strictly to **`/motion-design`** (`motion-design/references/motion-thinking.md`, `motion-design/references/ffmpeg-media.md`).

---

## 5. Case Studies: Before vs. After

### Example 1: Software Product Copy
- **Before (Slop)**:
  > *"In today's ever-evolving digital era, enterprises must navigate an increasingly complex landscape. Our platform is not just a ledger, but a groundbreaking, bespoke solution that unlocks the full potential of your operational synergy. Through our comprehensive suite—engineered for optimal performance—you can revolutionize your core workflows."*
- **After (Humanized & Grounded)**:
  > *"Independent grocery stores routinely lose margin in two places: stockouts that go unnoticed until a customer leaves, and credit sales recorded on loose receipts that get misplaced. This application tracks inventory and customer balances on a single screen, sending automated WhatsApp reminders for overdue payments. During trial deployments, store owners reduced daily bookkeeping from 60 minutes to 10."*

### Example 2: Extreme Fence-Sitting
- **Before**: *"Ultimately, deciding between Supabase and AWS RDS comes down to your personal workflow preferences and project requirements."*
- **After**: *"If you are bootstrapping with an infrastructure budget below \$50/month, start with Supabase. If you require dedicated VPC peering, HIPAA compliance, and isolated multi-region read replicas, provision AWS RDS."*

### Example 3: Theatrical False Negation
- **Before**: *"This is not just about raw query execution speed; it is about reshaping how we envision the future of enterprise software engineering."*
- **After**: *"Query speed is a baseline benefit. The primary win: developers can deploy schema migrations daily without fearing distributed deadlocks."*

---

## 6. Pre-Handoff Quality Checklist

### Substance & Meaning
- [ ] Passes Topic-Swap Test (cannot be transplanted onto an arbitrary competitor).
- [ ] Passes "So What?" Test (every claim carries measurable consequences for the reader).
- [ ] Takes a clear stance (zero fence-sitting).
- [ ] Zero fabricated anecdotes, metrics, or citations.
- [ ] Opens immediately on the core problem; conclusion provides actionable next steps rather than hollow summaries.

### Form & Cadence
- [ ] Varied sentence cadence (*burstiness*: includes 4-word punchy sentences alongside compound clauses).
- [ ] Free of banned clichés (*delve, tapestry, beacon, unlock, navigate the landscape*).
- [ ] Em dashes, bold-colon bullets, and formal connectives do not cluster in tight proximity.
- [ ] Stripped of conversational chatbot residue (*"Certainly!", "I hope this helps!"*).

### Code & UI Microcopy Alignment
- [ ] UI microcopy is free of botsplaining, decorative eyebrow labels, arbitrary numbering, and redundant subtitles.
- [ ] Code is free of comments merely repeating syntax, with zero `// TODO` stubs.

---

## 7. UI Surface Copy Anti-Slop (Copy-Only Boundary)
Visual rules live canonically in **`/antislop-ui`**. Within UI surfaces, `/antislop-writing` governs **microcopy hygiene only**:
- **Zero Fake Entities**: Never invent fake product names, company brands, or user accounts in templates.
- **No Eyebrow / Decorative Numbering / Subtitle Reflex**: Strip uppercase eyebrows (`FEATURES // 01`), arbitrary card numbering, and passive subtitles that restate the heading.
- **No Botsplaining or Fake Status Badges**: Delete instructional filler (*"Click the button above..."*), hollow buzzwords (*seamless, robust, effortlessly*), and unwired `"LIVE"`/`"SYNCED"` copy.

---

## 9. Calibrated Voice Profiles & Parser Boundaries

> Grounded in the architectural absorption of `conorbronsdon/avoid-ai-writing`.

### 9.1 Calibrated Voice Profiles
Select an explicit tonal register before drafting or editing:

| Profile | Target Audience | Syntactic Invariants | Banned Traits |
|---|---|---|---|
| **Technical** | Engineers, Architects | High information density, concrete metrics, code diffs, explicit trade-offs. | Marketing buzzwords, vague adjectives, emotive flourishes. |
| **Blunt** | Incident Commanders, Decision Makers | Active voice, short sentences (5–12 words), immediate findings first, zero hedging. | Politeness filler, throat-clearing, diplomatic qualification. |
| **Professional** | Cross-functional stakeholders | Structured, outcome-focused, clear business impact, neutral tone. | Conversational slang, sycophantic praise, robotic bullet lists. |
| **Casual** | Developer blogs, community updates | Natural human cadence, contractions allowed (*don't, we've*), warm and direct. | Formulaic hooks, excessive emojis, artificial excitement. |

### 9.2 Parser Boundary Defense (Edit-in-Place Protection)
When humanizing or polishing prose in mixed technical documents:
1. **Never Touch Code Blocks**: Blocks delimited by ```` ``` ```` must remain byte-for-byte identical. Do not alter comments inside code unless explicitly directed.
2. **Preserve Frontmatter & Metadata**: YAML/TOML frontmatter blocks (`--- ... ---`) and JSON headers must be bypassed entirely.
3. **Preserve Technical Identifiers**: Never rewrite filenames, terminal commands, environment variables (`$HOME`), API flags (`--verbose`), or symbol names.
4. **Target Pure Prose Only**: Restrict editing passes strictly to body paragraphs, headings, and list descriptions.


---

## 10. The Anti-First-Choice Invariant & Moves Ledger (Absorbed from `mankidev/antialgorithm`)

AI models converge on the top-1 statistically average output (e.g., generic purple gradient cards, "streamline your workflow" copy, or sterile symmetric grids).

### 10.1 The Anti-First-Choice Invariant (Move-Away Protocol)
1. **Explicit Cliché Recognition**: Before generating UI layouts, copy, or variable naming, mentally identify the model's top-1 default choice.
2. **Deliberate Divergence**: Explicitly reject that initial impulse and choose an alternative grounded in the project's unique functional domain.
3. **Organic Materiality**: Avoid sterile digital perfection in UI and SVG assets. Introduce subtle optical balance, dynamic rhythm, or organic character rather than robotic uniformity.

### 10.2 The Moves Ledger (Anti-Counter-Slop)
Counter-slop can easily degenerate into its own cliché (e.g., overusing brutalism, dark mode, or monospace fonts everywhere once learned).
- Maintain an implicit or explicit "Moves Ledger": track the core creative technique applied in the current screen.
- Do not blindly repeat the same creative move across unrelated screens or deliverables.

---

## 🧹 Code Comment Hygiene & AI-Slop Purge

> **Pattern Origin**: Absorbed from `miqdadbadjuber/anti-slop` (§8 External Proposal Protocol).

AI agents frequently generate excessive, performative, and distracting comments that clutter production codebases. Enforce surgical comment hygiene across all generated and edited files:

### 1. Forbidden Comment Anti-Patterns (`SLOP-COMMENT-*`)
- **Banner / Separator Lines (`SLOP-COMMENT-BANNER`)**:
  - Prohibit decorative comment ASCII lines (`// ==========================================`, `/* ----------------- */`, `// ####################`).
  - Use modular file separation, whitespace, or clean function scoping instead of decorative dividers.
- **Obvious Restatements (`SLOP-COMMENT-ECHO`)**:
  - Prohibit restating what the code syntax already says:
    - *Anti-pattern*: `const user = fetchUser(); // Fetch user from database`
    - *Anti-pattern*: `if (!isValid) return; // If not valid, return early`
    - *Anti-pattern*: `let total = 0; // Initialize total to zero`
  - Let self-documenting variable and function names express intent.
- **Workflow & Step Numbering (`SLOP-COMMENT-STEPS`)**:
  - Prohibit step-by-step procedural numbering in code (`// Step 1: Validate payload`, `// Step 2: Query DB`, `// Step 3: Transform response`).
  - Decompose linear procedures into clean helper functions or idiomatic pipelines.
- **Generic Section Labels (`SLOP-COMMENT-LABELS`)**:
  - Prohibit empty categorical headers (`// Variables`, `// Main logic`, `// Helper functions`, `// Event listeners`, `// Imports`).
- **Vague Placeholders & Fake TODOs (`SLOP-COMMENT-VAGUE`)**:
  - Prohibit lazy AI placeholders (`// TODO: Handle this properly`, `// TODO: Add more validation here`, `// Logic goes here`).
  - Either implement the production-grade handling or define an explicit, typed error contract.
- **JSDoc / TSDoc Signature Echoes (`SLOP-COMMENT-TYPEDUP`)**:
  - Prohibit duplicating TypeScript types in JSDoc comments (`@param {string} id - The id of the user`).
  - Document only: units of measurement (e.g., milliseconds), boundary conditions, invariant requirements, or non-obvious failure modes.
- **Decorative Emojis in Code (`SLOP-COMMENT-EMOJI`)**:
  - Prohibit decorative emojis in production source comments (`// 🚀 Launch rocket!`, `// ⚠️ Be careful here`). Emojis are reserved exclusively for structured user-facing CLI logs if explicitly configured.

### 2. Permitted & Mandated Comments
- **The "Why", Not the "What"**: Document non-obvious architectural choices, upstream bug workarounds, mathematical formulas, or business rule constraints.
- **Safety & Invariants**: Document preconditions, thread-safety boundaries, or database lock ordering.
- **External Citations**: Link to specific issue tickets, RFC numbers, or CVE advisories explaining why a pattern was chosen.

---

## ✍️ Copywriting De-Slop & Human Prose Standard

> **Pattern Origin**: Absorbed from `miqdadbadjuber/anti-slop` (§8 External Proposal Protocol).

Transforms generic AI copy into high-signal, human-crafted product prose:

1. **Purge AI Cliché Vocabulary**:
   - Prohibit tired AI vocabulary: *"supercharge"*, *"seamless"*, *"effortless"*, *"unleash"*, *"dive into"*, *"delve"*, *"testament"*, *"tapestry"*, *"game-changer"*, *"in today's fast-paced world"*, *"beacon"*, *"plethora"*.
   - Replace with plain, domain-specific verbs: *"build"*, *"run"*, *"deploy"*, *"filter"*, *"export"*, *"connect"*.
2. **Eliminate False Urgency & Marketing Fluff**:
   - Ban manufactured urgency badges and empty promotional chips (*"Action required!"*, *"Limited availability"*, *"Exclusive offer"*) unless tied to genuine transactional domain state.
3. **Eliminate Botsplaining & Instructional Over-Explanation**:
   - Never explain standard UI affordances to users (e.g., *"Click here to submit the form"*, *"Enter your text in the box above"*).
   - Use concise placeholder text and clear semantic button labels (`"Save Changes"`, `"Delete Workspace"`).
4. **Concrete Over Abstract**:
   - Replace vague claims (*"High-performance database caching"*) with concrete technical metrics or outcomes (*"Sub-millisecond Redis response caching"*).
5. **Benefit-Led Headings & Zero UI Em-Dashes (`gemini-frontend-design`)**:
   - Lead UI headings (`<h1>`–`<h3>`) with user benefits rather than raw spec numbers (`"Instant local reasoning"`, not `"256 GB RAM Tier"`), keep headlines whole without `<br><em>` italic splits, and eliminate em-dashes (`—`) or spaced en-dashes from generated HTML/JS UI copy.

---

## 🔍 Two-Pass Diagnosis-to-Validation Gate

When rewriting existing prose, enforce strict separation between **Diagnosis** and **Reconstruction**, gated by deterministic validation (`scripts/validate-prose.js`):

1. **Pass 1 — Diagnosis & Fact-Lock**: Scan banned AI-isms, measure sentence-length monotony ($\text{CV} < 0.35$), lock immutable facts (numbers, percentages, currencies, ISO dates, URLs, code identifiers), and identify audience + intent before rewriting a word.
2. **Pass 2 — Reconstruction**: Rewrite directly from the diagnosis notes — preserve every locked fact verbatim, vary sentence cadence naturally (mix short 3–5 word punches with multi-clause sentences), replace abstract verbs with concrete actions, and strip rigid AI templates.
3. **Pass 3 — 4-Gate Script Validation**: Run `node C:\Users\Luthfi\.gemini\config\skills\antislop-writing\scripts\validate-prose.js --before <src> --after <out> --clean --json` to verify: (1) zero missing locked facts, (2) zero surviving banned phrases/invisible Unicode, (3) sentence burstiness ($\text{CV} \ge 0.35$), and (4) bounded lexical/length drift. On gate failure, loop back to Pass 2.

---

## 🎯 Expanded AI Rhetorical Catalog & Indonesian Guardrails

- **23 Expanded AI Writing Tells (`miqdadbadjuber/anti-slop` #70)**:
  - *Openers & Suspense*: Chatbot Openers (`"Great question!"`, `"Certainly!"`), Teaser Reveals (`"The result?"`, `"Plot twist:"`), Scene-Setting Hypotheticals (`"Picture this:"`), Faux-Intimate Reader Address, Audience Sweep, Straw-Man Setup.
  - *Syntax & Diction*: Copula Avoidance, Vague Quantifiers, Nominalized Verbs, Deferred Subject, Self-Answered Questions, Participial Tack-Ons, Anaphora Stacks, Escalation Tails.
  - *Closers & Formatting*: Mic-Drop Closers, Summary Echo, Reflexive Concession, Knowledge-Cutoff Disclaimers, Colon-Reveal Headings, Template Section Names, Bullets for an Argument, Exclamation Stacking, Line-Per-Sentence Posts. *(Not a ban: colons introducing factual lists, definitions, or quotes remain valid punctuation.)*
- **Indonesian Anti-Calque & Reduplication Guard (`humanizer-indonesia`)**: Avoid stiff English calques (*kalke*) and formal sentence openers like `"Konsekuensinya,"` or `"Sedangkan,"` when natural connectors flow directly. When purging em-dashes (`—`), **never strip ASCII hyphens (`-`) inside Indonesian reduplicated words** (e.g., `terus-menerus`, `masing-masing`).

