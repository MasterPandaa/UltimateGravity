# CHANGELOG: UltimateGravity Autonomous Engineering System

All notable changes to the UltimateGravity system architecture are documented in this file.

---

## 🧭 Evolution Milestones

```mermaid
flowchart LR
    v1["v1.0 - v2.0<br/>Foundations<br/>Swarm & Socratic"]
    v3["v3.0 - v4.0<br/>Tri-Role Genesis<br/>Qoder & Devin Sentinel"]
    v5["v5.0 - v6.2<br/>Quad-Role Sentinel<br/>AppSec Veto & Invariants"]
    v63["v6.3 - v6.4<br/>Public Release<br/>Web-Bench Absorptions"]
    v65["v6.5.0 - v6.5.2<br/>Spec-Kit & Swarm<br/>100-Case Harness"]
    v66["v6.6.0 (Latest)<br/>6-Role + Creative Studio<br/>113-Case Harness"]

    v1 --> v3
    v3 --> v5
    v5 --> v63
    v63 --> v65
    v65 --> v66
```

> [!NOTE]
> **Lineage & Versioning Note**: Versions `v1.0.0` through `v6.2.0` document the pre-release architectural research iterations and private laboratory prototypes engineered by [@MasterPandaa](https://github.com/MasterPandaa). Version `v6.3.0` marks the initial canonical public open-source release on GitHub, and `v6.6.0` expands the core Quad-Role engineering baseline into the 6-Role Engineering + Creative Studio architecture.

---

## [v6.6.0] - 2026-12-05

### Added
- **Creative Studio Roles (`uiux-designer`, `motion-3d-artist`)**: Added autonomous UI/UX brand and cloud-first 3D/motion specialist profiles enforcing 8GB RAM / 1GB GPU boundaries without local diffusion weights.
- **Unified Creative Skill Hubs**: Consolidated brand, motion, 3D, and diagram workflows into `/brandkit`, `/motion-design`, `/3d-design`, and `/diagram-design`, including expressive micro-interactions, `scenes.md` storyboards, `shaderpad`, R3F physics/post-processing caps, and lightweight `forma` B-rep 3D CLI, `dotLottie`, `manimgx`, `openverse`, and `earshot` options.
- **2-Pillar QA System Audit & Usability Matrix (`/qa-audit`)**: Added Functional vs. Non-Functional audit scorecards, Stakeholder UAT sign-off, compatibility matrices (tiers, desktop OS, data upgrades, network profiles), and empirical usability metrics (Adjusted Wald TCR, SUS, Cognitive Walkthrough).
- **Backend, SEO & Planning Guardrails (`/fullstack`, `/plan-project`, `/scraping`)**: Added Node.js Event Loop protection (`stream-json` pipeline / `worker_threads`), 1-to-1 `301` redesign URL migration & staging `noindex` removal gates, vertical-slice tracer bullet DAG tasks, and on-demand `crawlee`/`docling` options.
- **Human-Relatable UX & AI Trust Gates (`/antislop-ui`, `/ux-audit`)**: Added human-relatable unit translation rules, zero-CLS `skullet` skeleton guidance, and AI-interface trust/fallback checks.
- **Benchmark Ratchet Cases**: Expanded regression assertions (`rule-hygiene-090` through `rule-hygiene-102`) validating the 6-role layout, creative hubs, dispatcher routing, plugin hygiene, and 2-pillar QA gates (113 total test cases).

### Changed
- **Multi-Agent Routing & Tool Alignment**: Synchronized global role definitions, skill router mappings, dispatcher routing, watchdog alerts, and tier manager allowlists to the canonical 29-skill and 6-role architecture.
- **QA Audit Hub Routing (`/qa-audit`)**: Wired 2-pillar audit orchestration, UAT sign-off, compatibility, and usability gates across the QA skill, Go/No-Go release matrix, and `qa-engineer` profile.

### Fixed
- **Disabled Plugin & Orphan Cache Detection**: Updated token and MCP profile scripts to read plugin enablement state from user configuration and archived unreferenced cache directories.

### Optimized
- **Global Rules Payload**: Compacted `GEMINI.md` from 146 lines (~4,087 tokens) to 99 lines (~2,770 tokens) while preserving all operational invariants and benchmark assertions.

---

## [v6.5.2] - 2026-12-04

### Added
- **Prose Edit Library (`/antislop-writing`)**: Added a compact 8-Criteria Humanization Rubric and before/after transformation library to speed up diagnosis and reconstruction without loading heavy guides.
- **Model Supply-Chain & Credential Boundary (`/security-audit`)**: Added static model-file auditing (`gguf-radar`) for `.gguf`/Safetensors weights and poisoned chat templates alongside host-only credential boundaries for sandboxes.
- **Conformal Abstention Gate (`/eval-harness`)**: Added conformal prediction-set routing (`auto` vs `review`) to prevent gating automation on uncalibrated raw confidence scores.
- **On-Demand Domain Backlog (`FUTURE_SKILLS_BACKLOG`)**: Cataloged `generate-icons`, `gguf-radar`, `seo-monster`, `wyzowl/sfx-kit`, and native Rust `fframes` video rendering while keeping Turn-0 lean.

### Changed
- **Two-Pass Prose Workflow (`/antislop-writing`)**: Formalized sequential Pass 1 (Diagnosis & Fact-Lock) and Pass 2 (Reconstruction & Gate) routing to preserve numbers, dates, and proper nouns before rewriting.

---

## [v6.5.1] - 2026-12-01

### Added
- **Deterministic Prose Gate (`/antislop-writing`)**: Added a 4-gate validator checking locked facts, 23 expanded AI rhetoric patterns, invisible Unicode, burstiness, and drift to stop text regressions.
- **Material 3 Expressive & UI Craft (`/antislop-ui`, `/ux-audit`)**: Added verified M3E motion/radius specs, 75%/100%/150% zoom checks, below-the-fold verification, logical CSS layout rules, and UI honesty guards.
- **Swarm & Worktree Guardrails (`/plan-project`)**: Added 4-part worker brief contracts, contract-first port isolation, 8GB RAM concurrency caps, and research budgets to prevent parallel collisions and OOM stalls.
- **Verification & Eval Hardening (`agent-judge`, `/eval-harness`)**: Added cross-model verifier rules, 4-category unfaithful-report checks, holdout replay, unreachable graders, and Wilson CI lift checks.
- **Structural Review & Proof Staleness (`/code-review`, `/qa-audit`)**: Added SSoT drift, implicit state-machine, and layer-boundary audit lenses alongside code-hash staleness and planted-bug verification gates.
- **Composite CVE Triage & Code Guards (`/security-audit`, `/antislop-code`)**: Added EPSS, CISA KEV hard-override, and SSVC v2 triage, shell-wrapper bypass checks, and Python stdlib-shadowing guards.
- **Cache-Forked Compaction (`/tokencontext-audit`)**: Added deterministic tool-output pruning and byte-identical prefix preservation to maintain KV-cache efficiency.
- **On-Demand Domain Backlog**: Cataloged selective Rust hot-path porting, procedural SVG/SFX, motion primitives, growth skills, paper auditing, and CVE intelligence without Turn-0 bloat.
- **Continuous Benchmark Coverage**: Expanded automated regression verification from 57 to 91 passing test cases with zero regressions.

### Fixed
- **Prose Validator References (`/antislop-writing`)**: Replaced orphaned Python script commands and stale path pointers with a working local Node.js validator.

---

## [v6.5.0] - 2026-11-30

### Added
- **Spec-Driven Planning (`/plan-project`)**: Added requirements planning before coding begins to prevent misunderstandings and unnecessary rework.
- **Silky UI Animations (`/antislop-ui`)**: Added natural spring physics and scroll animations to eliminate stutter and frame drops in web apps.
- **Smarter Agent Delegation**: Handled everyday tasks directly instead of spawning extra helper agents to speed up answers and save tokens.
- **Security Audit Checklists (`/security-audit`)**: Added official OWASP, HackTricks, and MITRE ATT&CK vulnerability checklists to catch security bugs before release.
- **On-Demand Creative & Data Tools**: Added instant support for 3D shaders, binary analysis, and drag-and-drop charts to eliminate setup friction.
- **Continuous Quality Benchmarks**: Added 19 automated regression tests across the test suite to ensure updates never break existing capabilities.

### Changed
- **Matching Command Names**: Renamed all skills to match their slash commands directly (e.g. `/qa-audit`, `/ux-audit`, `/antislop-ui`) with zero confusing aliases.
- **Consolidated Audit Tools**: Merged separate QA, design, and UX tools into unified hubs so you only need one command per task.
- **Unified Atlassian Hub**: Grouped Jira and Confluence project actions together under a single `/jira` command.

### Fixed
- **Visual Design Verification**: Fixed the browser check hook to reliably inspect websites before marking design tasks done.
- **Faster Startup & Leaner Prompts**: Removed outdated background telemetry to keep the agent fast, responsive, and token-efficient.

---

## [v6.4.3] - 2026-11-27

### Added
- **Tripartite Planning with Files**: Absorbed disk-backed scratchpad protocol (`task_plan.md`, `findings.md`, `progress.md`) into task-dag reference to eliminate context rot and session amnesia.
- **Compound Engineering Lifecycle**: Absorbed 4-stage compounding loop (`Plan -> Work -> Review -> Compound`) into harness-distiller reference to ensure diagnostic insights persist across sessions.
- **Context-Mode Output Virtualization**: Absorbed SQLite FTS5 BM25 search-buffering protocol into token-optimizer reference to virtualize heavy tool outputs (>5KB) and reduce context bloat by up to 98%.
- **Skill & MCP Supply-Chain Security Audit**: Absorbed NVIDIA SkillSpector and Snyk Agent-Scan two-stage static pattern matching and semantic risk scoring protocol into security-audit reference to safeguard against prompt injection, tool poisoning, and credential harvesting.
- **Icon Design System & SVG Consistency Rubric**: Absorbed kubai-icons 24x24 geometry constraints, 3-state variants (default, badged, slashed), and currentColor inheritance into design-system reference to ensure clean, consistent custom SVG icon generation.
- **Cognitive Evaluation Invariants**: Absorbed AARRI-Bench 3 cognitive evaluation invariants (Context Sensitivity, Adversarial Independence, Methodological Verification) into agent-judge reference to prevent premature completion and yes-man drift.
- **W3C Design Token Extraction**: Absorbed Dembrandt Playwright-based W3C DTCG design token sampling heuristics into token-architecture reference to enable zero-guesswork palette and typography extraction.
- **Optical Interface Craft Invariants**: Absorbed ECC optical engineering rules (concentric nested radius formula R_inner = max(0, R_outer - padding), tabular-nums anti-jitter, text-wrap balance/pretty) into optical-interface-craft reference.
- **Raw-Evidence Preservation Invariant**: Absorbed arXiv:2610.30755 empirical findings into rag-and-agent-eval-metrics reference, establishing the Anti-Mutation Memory Law that bans lossy background memory mutation and mandates timestamped raw evidence retention.
- **7-Question False-Positive Security Gate**: Absorbed Agentic-Bug-Hunter false-positive elimination rubric into deepsec-audit-workflow reference, enforcing deterministic PoC modeling, source reachability, and unbroken taint verification before confirming vulnerabilities.
- **Regression Test Suite Expansion**: Expanded core-rules benchmark suite to 35 test cases (rule-hygiene-016 through rule-hygiene-024) under the Ratchet Principle to permanently lock in and verify all newly absorbed architectural invariants.
- **The Ratchet Invariant Codification**: Codified mandatory benchmark expansion rule in GEMINI.md (§7 and §8) requiring all architecture mutations to append automated test assertions before pre-commit gating.

---

## [v6.4.2] - 2026-11-25

### Added
- **Narrative Motion & Hero Depth**: Distilled continuous-world anti-slide rules, brand-derived motion briefs, independent depth planes, and clean alpha-compositing guards into motion animation references.
- **Mobile Scroll-Depth Checklist**: Added separate mobile art-direction and multi-state scroll verification checks (opening, midpoint, exit, reduced-motion) to responsive diagnosis checklists.
- **Gemini-4 UI Discipline & Severity-Cap Eval**: Absorbed 3-size body typography, decorative badge/button-wall bans, benefit-led zero-em-dash UI copy rules, and ParseBench severity-cap scoring invariants into existing skill references.
- **Animation Leak Hardening & Capture Protocols**: Absorbed settled-viewport stitched full-page capture, "only play in view" offscreen animation gating (`is-offscreen`/RAF/WebGL disposal), and removal-first decorative stacking guards into Playwright, Impeccable, GSAP, and Anti-Slop references.
- **Multi-Session Handoff Structure**: Absorbed 3-tier Markdown working memory (`session.md` <= 40L, `indexes/` <= 25 entries, `[stale]` TTL, pointer & dedup guards) into Context Guardian references while preserving strict offline secret-scan boundaries.
- **Truthful Copy, Fact-Verify & Anti-Mojibake**: Absorbed truthful product-copy/reference-isolation rules, Step-0 SDK/product fact verification (`superior-skills`/`garden-skills`), and explicit UTF-8 anti-mojibake guards into UI craft and PowerShell references.
- **GSAP Font Refresh & Persuade Microcopy**: Absorbed `document.fonts.ready` ScrollTrigger refresh, honest microcopy guards, and 8-second landing density caps (`design-taste`) into GSAP and Impeccable references.
- **Skill Lifecycle & M3 Guards**: Added read-only owner deduplication checks, fold-tracking ledger, and adherence-in-use validation (`autoharness`) to harness pillars, plus Material Design 3 anti-slop rules to Android UI references.

### Changed & Removed
- **Skill Catalog Consolidation (Phase 1)**: Reduced local skills from 43 to 25 by merging 15 overlapping skills into domain hubs (`clean-code-fullstack`, `design-system`, `anti-slop`, `qa-skills`, `diagnosing-bugs`, `harness-distiller`, `token-optimizer`, `task-dag`, `agent-judge`, `security-audit`) and archiving 3 legacy/hook-only skills (`readme-craft`, `workspace-indexer`, `persistent-shell`).
- **Benchmark Target Sync**: Updated `rule-hygiene-010` target from retired `readme-craft` to `github-craft` architecture reference.
- **L0 Skill Budget Compliance (Phase 2)**: Rewrote 15 oversized `SKILL.md` specifications to <= 23 lines (L0 <= 60 budget) while preserving full procedural playbooks in `references/playbook.md`.
- **Sub-Agent Skill Sync**: Updated `fullstack-developer`, `qa-engineer`, and `security-engineer` profiles to reference consolidated domain skill hubs instead of archived legacy skills.
- **MCP Profile & Discovery**: Slept heavy/situational MCPs (`supabase`, `firecrawl`, `figcraft`) to cut active tools from 149 to 61, and added a Sleeping MCP Discovery index in `GEMINI.md` for on-demand wake-up.
- **CLI Tooling Alignment**: Installed `@playwright/cli` (`0.1.25`) and `@officecli/officecli` (`1.0.163`) globally on PATH so `playwright-cli` and `officecli` skills execute natively.
- **Impeccable Skill Upgrade**: Upgraded `impeccable` skill and binary engine to `v4.10.0` (`engine v0.1.27`), preserving compact L0 frontmatter and playbook references.

---

## [v6.4.1] - 2026-11-24

### Fixed & Optimized
- **Storage & Memory Optimization**: Optimized internal conversation caching and pruned bloated runtime storage to prevent UI freezing and memory crashes.
- **Faster Startup & Process Optimization**: Consolidated background hooks into a single runner, cutting process spawns by 66% and reducing startup latency.
- **Database Maintenance**: Defragmented historical conversation databases to ensure data integrity and improve query performance.

---

## [v6.4.0] - 2026-11-23

### Added & Optimized
- **Runtime Defenses & Setup Guardrails**: Codified 5 silent Antigravity failure defenses (24KB truncation cap, 20K token budget, reviewer isolation) and AST-level protected branch push prevention.
- **Self-Improving Memory & Lifecycles**: Integrated Google SIM, SIRF runtime framework, and Wiki-Mediated Skill Evolution for experience compilation without context noise.
- **Long-Running Lifecycle & Deliberation**: Added Two-Agent shift lifecycle, single-feature bounding with automated rollback, and vendor-blind multi-agent cross-examination.
- **Context Guardian & Handoff Protocols**: Enforced "Never Compact Mid-Task" invariant and two-zone context advisories to eliminate in-flight task amnesia.
- **Counterfactual Branch Repair**: Added tree-search rollback and counterfactual branch comparison in step checkpoints for non-destructive state recovery.
- **Design System & Semantic Contracts**: Codified semantic DESIGN.md specifications and token scales for deterministic cross-agent UI consistency.
- **Code & Copy Anti-Slop Purge**: Purged decorative comment banners, obvious syntax restatements, and marketing buzzwords to enforce human-grade engineering prose.
- **Micro-Interactions & GPU Animation**: Enforced GPU compositor exclusivity, direct frame-loop DOM style mutations, and tabular-num stability for jank-free 60fps UI.
- **Deep Browser QA Inspection**: Absorbed the 8-trap layout inspection matrix, detecting hidden element collisions, scroll clipping, and responsive viewport failures.
- **Security Audit & Pipeline Hardening**: Codified AI vulnerability signatures, container security profiles, and AST-level payload checks across agent CI/CD workflows.
- **CLI Runtime & Permissions Spec**: Documented official Antigravity CLI flags (`-p`, `--output-format`, `--print-timeout`), sandbox execution boundaries, and granular permission allow schemas.

---

## [v6.3.1] - 2026-11-22

### Added & Optimized
- **Unified Launch Engine (`github-craft`)**: Absorbed `readme-craft` into `github-craft` ($L_0 \le 60$ lines), unifying all 5 Signatures of Mastery and PaperOrchestra ingestion while eliminating skill sprawl.
- **GitHub Actions CI Automation**: Deployed Windows runner pipeline (`.github/workflows/bench.yml`) executing 26 deterministic regression tests on push with dynamic status badge.
- **Community Governance Suite**: Established 100% GitHub Community Health score with root `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and YAML issue forms.
- **Multi-AI Audit Hardening**: Enforced 100% numerical consistency across all docs, banned unprovable superlatives, and mandated isolated notes-file release drafting.
- **Search Indexing Accelerator**: Codified profile pinning and backlink discovery protocols to bypass Googlebot search engine crawl lag.
- **Skill Redundancy Purge**: Converted `readme-craft` into a backward-compatible 19-line redirect to `github-craft`.

---

## [v6.3.0] - 2026-11-21

### Added & Optimized
- **Automated Regression Suite (`bench-runner.js`)**: Standalone zero-dependency test runner validating 26 regression test cases across Browser, Sequential Code, Core Rules, and Skill Activation suites.
- **Lexical-First Grep Hierarchy**: Replaced heavy vector embeddings with exact regex codebase search, eliminating semantic drift and saving ~1.5 GB RAM.
- **Dual-Gate Memory Compaction (MaxIM)**: Enforced capacity-constrained memory bounds ($|S_t| \le C$) via Predictive Sufficiency and Recursive Consistency gates.
- **Production Harness Subsystems**: Codified empirical 7-subsystem architecture across the Agent Loop, LLM Provider, Tools Sandbox, Memory, Safety, Orchestration, and Extension surfaces.
- **Offline Sleep & Synthetic Rehearsal**: Integrated post-session consolidation (`memory-trimmer.js`) with benchmark rehearsal to prevent invariant forgetting.
- **Unified IT Operational Resilience (`it-soft-skills`)**: Consolidated 11 community skills into one lean meta-skill ($L_0 \le 60$ lines) for 4-tier audience translation and incident triage.
- **PRD-to-Engineering Matrix**: Integrated 3-layer spec decomposition (Story $\to$ Contract $\to$ Assertion) into `clean-code-fullstack`.
- **GitHub Launch Architect (`github-craft`)**: Authored 7-pillar repository launch playbook with 21:9 banner specs, evergreen About descriptions, and 18 trending SEO topics.

### Fixed & Cleaned
- **Reference Integrity**: Repaired broken link in `agent-judge/SKILL.md` pointing to missing `references/rubrics.md`.
- **Telemetry Ledger Hygiene**: Purged 8 stale ghost telemetry records from `skill-usage.json`.

---

## [v6.2.0] - 2026-11-16

### Added & Optimized
- **Quad-Role Architecture Synchronization**: Full parity across `fullstack-developer`, `qa-engineer`, `data-engineer`, and `security-engineer`.
- **Wazuh FIM & LOLBin Correlation**: File integrity monitoring for agent configuration roots (`~/.gemini`) and Sysmon Event ID correlation.
- **Rad Spacing Hierarchy & 10-Pass UI Unslop**: 40% spacing scale ($1.4\times$) and Pass 0 Design Archetypes eliminating multi-variable CSS churn.
- **STRIDE Threat Modeling & Container Hardening**: Pre-implementation architectural threat analysis and non-root Docker isolation.
- **HackerOne VRT 7-Question Validation Gate**: Objective falsification checks preventing severity inflation in security audits.

---

## [v6.1.0] - 2026-11-13

### Optimized & Cleaned
- **Host Footprint Pruning**: Reclaimed 1.79 GB disk space by decommissioning redundant background workers and legacy virtual environments.
- **Slack QA Notification Probe (`slack-qa-notify.ps1`)**: Automated webhook dispatch on test regressions and security veto halts.
- **Universal Operational Invariants (§4.H)**: Codified Elephant-Goldfish Review, Minimal Verifiable Blast Radius (MVBR < 50 lines), Call-Graph Reachability Triage, and Filesystem-First OpenAPI invariants.

---

## [v6.0.0] - 2026-11-11

### Added (Canonical Milestone)
- **Universal Context Packets (`task-dag --consumes`)**: Eliminated multi-agent context bleed by passing verified schema slices instead of raw chat histories.
- **Codebase Precedence Anchor (§4.B)**: Grounding principle where live repository source code and verified tests strictly override outdated documentation.
- **AST Outline Extractor (`ast-outline.js`)**: Sub-millisecond syntax skeleton generator pruning files >300 lines by ~85% token volume.
- **Dynamic MCP Profiler (`mcp-profile.js`)**: Tool gatekeeper keeping active MCP tools $\le 150$ on 8GB RAM host environments.

---

## [v5.0.0] - 2026-11-05

### Added & Optimized
- **Startup Token Diet**: Reduced Turn-0 system prompt payload by 67% via Progressive Disclosure.
- **Language Boundary Enforcement (§4.G)**: Mandated 100% English for all system skills, rules, scripts, and commit messages.
- **GoLive Production Deployment Safety**: Safe 5-stage deployment protocol across Vercel, Supabase, Cloudflare, and Stripe.

---

## [v4.0.0] - 2026-10-29

### Added & Optimized
- **Tri-Role Architecture Genesis**: Partitioned responsibilities into Full Stack Developer, QA & SDET, and Data Engineer.
- **Solo Direct Primary Loop Default**: Adopted Anthropic Applied AI standard folding 95% of workflows into a single high-speed agent loop.
- **Mandatory Step 0 Skill Ingestion**: Enforced fail-closed gate requiring subagents to read domain skills and quote operational invariants before code mutation.
- **Strict 3-Point Context Anchors & 4 UI States**: Codified pre-mutation caller/contract verification and mandatory UI states (Loading, Empty, Error, Success).
- **Persona Swarm Archival**: Decommissioned 12 legacy Bijuu persona subagents into `config/agents-archive/` to eliminate routing ambiguity.

---

## [v3.5.0] - 2026-10-29

### Added & Optimized
- **Pre-Emptive Diagnostic Watchdog Hook (`diagnostic-watchdog-hook.js`)**: Integrated instantaneous post-edit syntax verification (<150ms) for JSON, Python, and JavaScript on `PostToolUse` events.
- **Step Checkpoint & Differential Revert Engine (`step-checkpoint.js`)**: Engineered zero-git snapshot engine enabling differential inspection and instant state rollbacks.
- **Live Browser Error Sentinel (`browser-sentinel.js`)**: Deployed native Microsoft Edge headless probe detecting Vite overlay errors, React SSR hydration mismatches, and 500 crashes with ~20 MB transient RAM.
- **Rust-Powered Fast Topology Scanner**: Integrated native `fd.exe` binary into workspace indexer, accelerating directory scans to <350ms.

---

## [v3.0.0] - 2026-10-28

### Added & Optimized
- **Continuous File History & Shadow-Copy Rewind (`file-rewind.js`)**: Implemented automated pre-mutation snapshots on `PreToolUse` hooks with instant rollback safety net.
- **Stateful Persistent PowerShell Engine (`agy-exec.ps1`)**: Engineered session snapshots preserving working directory (CWD), environment variables, and virtualenvs across agent tool calls.
- **Background Incremental Workspace Indexer (`workspace-indexer.js`)**: Deployed incremental repository topology caching injecting fresh project context on `PostToolUse`.
- **Structured Task DAG State Machine (`task-dag.js`)**: Implemented dependency-aware task orchestration (`blockedBy`), cycle detection, and automatic Mermaid graph visualization.
- **Local Skill Telemetry Ledger (`skill-telemetry.js`)**: Built invocation frequency tracking and usage heatmaps in `skill-usage.json` to identify dormant skill pruning candidates.

---

## [v2.0.0] - 2026-10-26

### Added & Optimized
- **Regularized Recursive Self-Improvement (Google Research RRSI)**: Codified noise-adjusted safety floor ($S' \ge S^* - \delta$), token-ROI cost gates, and cosine-annealed L0 edit budgets.
- **Two-Pillar Research Decomposition (ZJU PaperGym)**: Separated methodological innovation from experimental execution with <5% anti-criterion leakage enforcement.
- **Socratic Codebase Derivation (Rederive Engine)**: Implemented first-principles inductive codebase analysis replacing passive documentation reading.
- **Web Escalation Hierarchy (Browser-Harness Standard)**: Established 3-tier fetch escalation (HTTP Fetch $\to$ Stealth Scrape $\to$ Headless Browser) slashing browser token overhead by ~60%.
- **Semantic Intent Declaration (Foremerge Protocol)**: Mandated explicit operation declarations (`replace/extend/deprecate`) prior to shared git worktree mutations.

---

## [v1.5.0] - 2026-10-24

### Added & Optimized
- **Design Token & 8pt Spacing Scale (@7thco.ui Standards)**: Enforced off-black color palettes, strict 8pt spacing rhythm (4/8/16/24/32px), and micro-interaction states across UI components.
- **3-Pillar Actionable Error Microcopy**: Standardized user error presentation requiring What Happened + Why + Direct Actionable CTA, prohibiting dead-end error dialogs.
- **Bloom Filter Cache Defense**: Integrated in-memory probabilistic filter patterns eliminating 99%+ redundant high-latency database queries.
- **Multi-Platform Public Scraper (`agent-reach`)**: Built structured zero-API data extraction across Reddit, X (Twitter), YouTube transcripts, GitHub, and RSS feeds.
- **Anti-Yes-Man Protocol**: Deployed proactive architectural critique filters enforcing blast-radius disclosure and objective risk falsification before code mutation.

---

## [v1.0.0] - 2026-10-23

### Added (Initial Research Prototype)
- **Autonomous Peer Squad Architecture**: Orchestrated 12 horizontal specialist worker personas with explicit task isolation boundaries.
- **Master Skill System Specification**: Standardized 80 specialized capability manifests with high-contrast display names, positive triggers, and negative routing boundaries.
- **Multi-Service MCP Ecosystem**: Integrated 12 Model Context Protocol servers across monitoring, database, browser scraping, and developer tools.
- **Automated Credential Session Keeper (`mcp-auth-keeper-safe.js`)**: Automated background token refresh and authentication state persistence on session startup.
- **Interactive SVG Architecture Visualizer (`architecture_map.html`)**: Built interactive node-graph visualizer for exploring inter-module system dependencies.
