# Prose Edit Library, 8-Criteria Rubric & Text Hygiene

## Prose Edit Library & 8-Criteria Rubric

Compact reference for the Two-Pass Prose Humanization workflow in `SKILL.md`. Read before Pass 1 (Diagnosis) and Pass 2 (Reconstruction).

### 8-Criteria Humanization Rubric (Target: > 4 / 5)

| # | Criterion | Pass Threshold |
|---|---|---|
| 1 | **Natural Rhythm** | Sentence lengths vary naturally (`CV >= 0.35` in `validate-prose.js`); mix short punchy lines with longer explanations. |
| 2 | **Concrete Verbs** | Replace abstract verbs (*leverage, facilitate, empower, optimize*) with direct physical or operational actions. |
| 3 | **Fact Preservation** | Numbers, dates, proper nouns, URLs, and inline code remain 100% verbatim. |
| 4 | **Zero Taboo AI-isms** | 0 banned patterns and 0 invisible Unicode characters. |
| 5 | **No Template Wrappers** | Cut symmetrical openings (*"In today's fast-paced world..."*) and wrap-up clichés (*"In conclusion, by leveraging..."*). |
| 6 | **Audience & Intent Fit** | Matches the selected Voice Profile (Technical, Blunt, Professional, Casual) without tonal drift. |
| 7 | **Signal Density** | Passes Topic-Swap and "So What?" tests — every sentence carries concrete consequence. |
| 8 | **Bounded Drift** | Meaning stays intact; length ratio stays `0.5–1.5` and Jaccard overlap `>= 0.25`. |

---

### Edit Library (Before / After Transformations)

#### 1. Abstract Verbs → Concrete Actions
- **Before**: *We need to leverage our robust observability pipeline to facilitate faster incident resolution.*
- **After**: *Route alerts through our existing tracing pipeline so on-call engineers spot failing services in under two minutes.*

#### 2. Flat Sentence Rhythm → Varied Burstiness
- **Before**: *The migration script reads the database schema first. It then compares the columns against the target model. After that, it generates the required SQL statements. Finally, it applies the changes in a single transaction.*
- **After**: *First, the migration script reads your live schema and diffs it against the target model. It generates the SQL. Everything runs inside one transaction—if a single column fails, the whole batch rolls back.*

#### 3. Stiff AI Template Structures → Direct Openings & Endings
- **Before**: *In today's rapidly evolving software landscape, choosing the right cache strategy plays a crucial role in application performance. It is important to note that Redis offers both speed and flexibility. In conclusion, implementing caching will elevate your system.*
- **After**: *Pick the wrong cache eviction policy and your p99 latency spikes under load. Redis works well here because it handles TTL expiry and atomic counters without extra middleware.*

#### 4. Diplomatic Fence-Sitting → Firm Conditional Stance
- **Before**: *Whether to use a monorepo or polyrepo depends on individual team preferences and organizational needs.*
- **After**: *Use a monorepo if one team ships coupled services and shared types. Split into polyrepos only when independent deploy cycles or strict access boundaries outweigh cross-repo coordination cost.*

#### 5. Fact-Locked Reconstruction (Numbers, Dates, Proper Nouns)
- **Before**: *On 2026-03-14, Acme Cloud reported that `sync-worker` reduced memory usage by 42.5% across 120 nodes, leveraging a robust new pooling architecture.*
- **After**: *On 2026-03-14, Acme Cloud cut `sync-worker` memory usage by 42.5% across 120 nodes by replacing per-request buffers with a shared connection pool.*
  *(Locked verbatim: `2026-03-14`, `Acme Cloud`, `` `sync-worker` ``, `42.5%`, `120`)*

#### 6. Generic CTAs → Concrete Post-Click Outcomes
- **Before**: *Learn more / Get started / Sign up / Try it / Book a call*
- **After**: *See how it works / Create your free account / Start your free trial / See it in action / Find a time that works* (match user intent—e.g., *See pricing* when checking price—promise a concrete post-click outcome, keep in-app `Operate` buttons concise `verb + object`, and never fabricate unverified social-proof counts like "Join 5,000+ users")

---

## Text Hygiene, Watermark Sanitization & Voice Preservation

> Concise operational guide for Unicode/watermark cleanup and authorized prose polishing. For AI-slop pattern catalogs and the 8-Criteria Rubric, see [`anti-ai-slop-guide.md`](anti-ai-slop-guide.md) and [`edit-library.md`](edit-library.md).

### 1. Authorized Scope & Honest Claims
- Process only text the user owns or is authorized to edit; preserve all required academic, legal, platform, and regulatory disclosures.
- **No Detector-Evasion Guarantees**: Automated AI-text detectors are uncalibrated proxies. Report measurable text changes honestly (e.g., removed invisible codepoints, varied sentence cadence); never claim a rewrite "proves human authorship" or "bypasses detectors."

### 2. Deterministic Unicode & Watermark Sanitization
- Strip invisible tracking/formatting characters (`U+200B`–`U+200D`, `U+FEFF`, `U+2060`, tag characters `U+E0001`–`U+E007F`, soft hyphens, exotic non-breaking spaces) and stray bidi controls unless required by RTL scripts or emoji joining sequences.
- Run deterministic cleanup and fact-lock checks via:
  ```powershell
  node C:\Users\Luthfi\.gemini\config\skills\antislop-writing\scripts\validate-prose.js --before <src> --after <out> --clean --json
  ```
- Protect non-prose spans byte-for-byte: fenced/inline code, CLI commands, file paths, URLs, citations, YAML frontmatter, and verbatim quotes.

### 3. Voice Preservation
- Keep the author's stance, domain terminology, regional spelling, and genuine technical edge. Never impersonate a named third-party writer or fabricate personal anecdotes/metrics (`[FILL: verified data]` if missing).
