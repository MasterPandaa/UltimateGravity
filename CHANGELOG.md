# CHANGELOG: UltimateGravity Autonomous Engineering System

All notable changes to UltimateGravity are documented here in concise, consolidated daily releases.

---

## 🧭 Evolution Milestones

```mermaid
flowchart LR
    v1["v1.0 - v2.0<br/>Research Foundations<br/>RRSI & Anti-Slop"]
    v3["v3.0 - v4.0<br/>Autonomous Harness<br/>Hooks & Solo-First Loop"]
    v5["v5.0 - v6.2<br/>Token Diet & AppSec<br/>Sentinel Veto & Invariants"]
    v63["v6.3 - v6.5<br/>Public Release<br/>Spec-Kit & 100-Case Suite"]
    v66["v6.6.2 (Latest)<br/>6-Role Creative Studio<br/>156-Case Architectural Gate"]

    v1 --> v3
    v3 --> v5
    v5 --> v63
    v63 --> v66
```

> [!NOTE]
> **Lineage**: Versions `v1.0.0`–`v6.2.0` cover pre-release research prototypes by [@MasterPandaa](https://github.com/MasterPandaa). Version `v6.3.0` marks the initial public open-source release, and `v6.6.x` scales the core engineering architecture into the unified **6-Role Engineering + Creative Studio** system with modular installation and live architectural verification.

---

## [v6.6.2] - 2026-12-08

### Added
- **Image Prompting & Visual QC Hub (`/image-craft`)**: Added 7-slot physical image prompting, typography limits, cloud-only iterative edits, and a 5-point visual inspection gate.
- **Deterministic SVG Logo Auditor (`/brandkit`)**: Added a zero-dependency vector logo auditor enforcing integer viewports, pure primitives, `16px` favicon legibility, and path-count limits.
- **Two-Tier UI Execution Gate (`/antislop-ui`)**: Added a `<= 12 KB` Fast-Track mode for direct components and layouts without multi-round discovery stalls.
- **Research-Backed Authoring Principles**: Codified a 30-line constitution grounded in nine academic papers covering rule pruning, instruction ceilings, adaptive reasoning, tool-first grounding, failure-driven rules, anti-staleness, and 1-hop progressive disclosure.
- **Regression & Paired A/B Verification**: Expanded the benchmark suite from 140 to 156 passing cases (`rule-hygiene-120`–`135`, including a reusable 8-task behavioral A/B harness and global 1-hop skill-reference gating) validated at `8/8` pass, `8/8` format compliance, `-11.6%` tool steps, and `-48.9%` reference bytes read.

### Changed
- **Root Rules & Skill Library Pruning**: Compacted global rules from 69 to 44 lines while retaining operational invariants and executive summaries, archived 8 rarely used skills (`30 -> 22` active), and trimmed verbose plugin descriptions (cutting Turn-0 load from `~8,250` to `~6,570` tokens).
- **Human-Review & Task-Scope Gates**: Required explicit human review before persisting skills or rules, restricted multi-phase DAG planning to `>= 5` files, and disambiguated creative skill triggers.
- **Reference Diet & Progressive Disclosure**: Consolidated active skill references from 188 (`1,261 KB`) to 159 (`1,065 KB`), added 1-hop *when-to-read* triggers across 8 skill hubs (closing the last 2-hop-only reference), added TOCs to 20 long non-UI references (with UX-laws SSoT sync), and flattened 4 redundant playbook router tables.
- **Scene-First Brand Archetypes (`/brandkit`)**: Replaced category-locked aesthetic presets with polarity-agnostic material archetypes and orthographic board templates aligned with the UI craft floor.
- **Frontend Visual Co-Load Routing (`/fullstack`, `uiux-designer`, `motion-3d-artist`)**: Enforced `/antislop-ui` co-loading for user-facing UI work and synchronized routers, tier allowlists, specialist profiles, and memory records.

### Fixed
- **Windows UI Launcher & Degraded Fallbacks (`/antislop-ui`)**: Standardized 35 reference playbooks on the native Windows launcher, fixed a broken command alias, and routed missing reviewer profiles to local fallbacks.
- **Stale References & Encoding Hygiene**: Removed hardcoded repo assumptions, dead links, Unix home-path commands, leaked frontmatter, foreign platform notes, obsolete skill names, UTF-8 BOMs, CRLF endings, and temporary refactor backups.

---

## [v6.6.1] - 2026-12-07

### Added
- **Modular Installation Profiles (CLI & Agent-Guided)**: Added 4 selectable installation modes (`full-overwrite`, `full-merge`, `core-only`, `skills-only`) across interactive PowerShell/Shell installers and chat-guided agent setup so adopters can adopt the full stack or only specific layers without overwriting existing setups.
- **10-Gate Live Architectural Integrity Suite**: Added real-time architectural verification (`arch-001`–`arch-010`) validating zero broken local/cross-skill links, zero orphan files or build artifacts, hardlink-aware MD5 deduplication, directory/LF/L0 manifest bounds, clean CLI wrappers and telemetry, English governance boundary, UX laws sync, visual SSoT separation, security posture, and live behavioral hook smoke tests.
- **UX, Copy & Motion Quality Gates**: Added context-aware feed prioritization, agentic execution transparency, outcome-driven Persuade CTAs, pricing/urgency honesty rules, low-res workprint-first motion checks, and dual post-export video verification.
- **Pre-Snapshot Secret Guard & Log Rotation**: Added sensitive filename and credential-content blocking (GitHub PAT, JWT, cloud API keys, private keys) before rewind snapshots are written, plus automatic 200 KB log rotation on session stop.
- **On-Demand Ecosystem Catalog**: Added selective on-demand entries for 2D CPU-safe filmmaking, TeX-free Rust document rendering, remote-VPS deployment, and per-skill cloud catalogs without increasing Turn-0 overhead.
- **Regression Coverage Expansion**: Expanded the automated benchmark suite from 113 to 140 passing cases (`rule-hygiene-103`–`119` plus 10 live architectural gates) with zero regressions.

### Changed
- **Anti-Formality Benchmark Engine**: Hardened the runner to fail hard on unknown assertion types, no-op tautology step tests, and JSONL parse errors; replaced 7 formality cases in browser-resilience and code-sequential suites with verifiable runtime and contract checks.
- **Cross-Skill Visual SSoT Deduplication**: Consolidated all visual hierarchy, typography, contrast, optical math, and 9-pass UI refactoring rules under `/antislop-ui`, trimming duplicated visual sections from prose and frontend architecture guides.
- **Global Rules & Changelog Discipline**: Pruned global rules from 98 to 68 lines via the Rule Pruning Test, relocated the Live Browser Gate into `/fullstack`, and codified strict same-day cross-conversation changelog consolidation with zero local paths or churn.
- **Post-Tool Secret Scanner & Hook Hygiene**: Expanded secret detection from 5 to 10 credential patterns (adding JWT, Bearer, Supabase, Firecrawl, and Slack) and stripped obsolete tool names from post-tool hook matchers.
- **Registry Normalization & Clone Distillation**: Standardized the on-demand registry to 100% English, synchronized the 29-skill and sleeping MCP inventory, removed a stale skill reference from `data-engineer`, and distilled `/clone` from 191 to 28 lines.

### Fixed
- **Skill Discovery & Encoding Hygiene**: Materialized `/jira` and `/clone` from NTFS junctions into standard directories for native Turn-0 discovery, normalized CRLF to LF across 5 skill manifests, repaired broken internal links, wired legitimate helper scripts, and restored the NTFS hardlink SSoT for UX laws.
- **Documentation Integrity**: Synchronized UX checklist section numbering and updated session-start reminder references.

### Removed
- **Redundant Global Rule Prose**: Removed tool-enforced read/output thresholds, edit/question tool hints, and duplicated routing tables from global rules (covered natively by tools, harness injection, and the skill router).
- **Security & Bloat Cleanup**: Revoked overly broad environment-dump shell allow grants, purged 18 credential-bearing history snapshots and 33 historical PAT log entries, removed unused watermark-cleaner sub-packages, deleted broken CLI wrappers and obsolete MCP backups, archived 2,869 upstream QA boilerplate files (cutting active skill files by 91%), and reclaimed ~2.0 GB of stale runtime storage and obsolete cloud memories.

---

## [v6.6.0] - 2026-12-05

### Added
- **Creative Studio Specialist Roles (`uiux-designer`, `motion-3d-artist`)**: Expanded the autonomous specialist architecture with dedicated UI/UX brand and cloud-first 3D/motion roles operating safely within 8GB RAM / 1GB VRAM boundaries.
- **Unified Creative Skill Hubs**: Added `/brandkit`, `/motion-design`, `/3d-design`, and `/diagram-design` hubs covering W3C DTCG tokens, expressive micro-interactions, GSAP/Three.js scenes, and lightweight cloud media workflows.
- **2-Pillar QA System Audit & Usability Matrix (`/qa-audit`)**: Added Functional vs. Non-Functional audit scorecards, Stakeholder UAT sign-off, compatibility matrices, and empirical usability metrics (Adjusted Wald TCR, SUS, Cognitive Walkthrough).
- **Backend, SEO & Planning Guardrails**: Added Node.js Event Loop protection, 1-to-1 `301` URL migration & staging `noindex` removal gates, vertical-slice tracer-bullet DAG tasks, human-relatable unit translation, zero-CLS skeletons, and AI-interface trust checks.
- **Regression Coverage Expansion**: Expanded automated regression assertions to 113 passing test cases validating the 6-role layout, creative hubs, dispatcher routing, and 2-pillar QA gates.

### Changed & Fixed
- **Multi-Agent Routing Alignment**: Synchronized global role definitions, skill router mappings, dispatcher routing, and tier allowlists across the 29-skill, 6-role architecture.
- **Disabled Plugin Awareness**: Updated token and MCP profiling scripts to respect disabled plugin states and prune unreferenced caches.

### Optimized
- **Global Rules Payload**: Compacted global rules from 146 lines (~4,087 tokens) to 99 lines (~2,770 tokens) while retaining all operational invariants.

---

## [v6.5.2] - 2026-12-04

### Added
- **Prose Edit Library (`/antislop-writing`)**: Added a compact 8-Criteria Humanization Rubric and before/after transformation library for fast prose reconstruction.
- **Model Supply-Chain & Credential Boundary (`/security-audit`)**: Added static model-weight and chat-template auditing alongside host-only credential boundaries for sandboxes.
- **Conformal Abstention Gate (`/eval-harness`)**: Added conformal prediction-set routing (`auto` vs `review`) to prevent gating automation on uncalibrated confidence scores.

### Changed
- **Two-Pass Prose Workflow (`/antislop-writing`)**: Formalized sequential Pass 1 (Diagnosis & Fact-Lock) and Pass 2 (Reconstruction & Gate) to preserve numbers, dates, and proper nouns.

---

## [v6.5.1] - 2026-12-01

### Added
- **Deterministic Prose Gate (`/antislop-writing`)**: Added a 4-gate validator checking locked facts, 23 AI rhetoric patterns, invisible Unicode, burstiness, and drift.
- **Material 3 Expressive & Zoom Audits (`/antislop-ui`, `/ux-audit`)**: Added M3E motion/radius specs, 75%/100%/150% zoom checks, below-the-fold verification, logical CSS layout rules, and UI honesty guards.
- **Swarm & Worktree Guardrails (`/plan-project`)**: Added 4-part worker brief contracts, port isolation, 8GB RAM concurrency caps, and research budgets.
- **Verification & Security Hardening**: Added cross-model verifier checks, holdout replay, unreachable graders, Wilson CI lift checks, structural audit lenses, composite CVE triage (EPSS + CISA KEV + SSVC v2), Python stdlib-shadowing guards, and cache-forked compaction.
- **Regression Coverage Expansion**: Expanded benchmark verification from 57 to 91 passing test cases.

### Fixed
- **Prose Validator Execution**: Replaced broken script invocations with a working local Node.js prose validator.

---

## [v6.5.0] - 2026-11-30

### Added
- **Spec-Driven Planning (`/plan-project`)**: Added 6-phase specification freezing before implementation to prevent scope drift and rework.
- **Expressive UI Motion & Security Checklists**: Added spring physics/scroll invariants, OWASP/HackTricks/MITRE ATT&CK audit checklists, and 19 new regression tests.

### Changed & Fixed
- **Direct Slash-Command Naming**: Aligned all skill directories to match their slash commands (`/qa-audit`, `/ux-audit`, `/antislop-ui`, `/jira`) and consolidated overlapping QA, UX, and design workflows into unified hubs.
- **Startup & Verification Reliability**: Fixed browser verification hooks and trimmed legacy background telemetry for lower startup latency.

---

## [v6.4.3] - 2026-11-27

### Added
- **Planning, Compounding & Context Virtualization**: Added tripartite file planning, 4-stage compound engineering loops, and SQLite FTS5 BM25 virtualization for large tool outputs (>5KB).
- **Supply-Chain & False-Positive Security Gates**: Added two-stage skill/MCP supply-chain scanning and a 7-question false-positive falsification gate.
- **Optical UI & Evaluation Invariants**: Added 24x24 icon rubrics, W3C DTCG token extraction, optical interface craft formulas, cognitive evaluation invariants, and raw-evidence preservation.
- **Benchmark Ratchet Policy**: Codified mandatory regression assertion growth for every architectural mutation (35 passing cases).

---

## [v6.4.2] - 2026-11-25

### Added
- **Narrative Motion, Mobile Scroll & UI Discipline**: Added brand-derived motion briefs, multi-state mobile scroll checks, offscreen animation disposal, removal-first decorative stacking guards, and UTF-8 anti-mojibake rules.

### Changed & Optimized
- **Catalog Consolidation & L0 Budget**: Consolidated overlapping skills into lean domain hubs with `SKILL.md` manifests under 60 lines, put heavy situational MCPs into sleeping mode (cutting active tools from 149 to 61), and aligned global Playwright and OfficeCLI tooling.

---

## [v6.4.1] - 2026-11-24

### Fixed & Optimized
- **Unified Post-Tool Pipeline**: Consolidated background post-tool hooks into a single process runner, cutting hook process spawns by 66% and defragmenting historical session storage.

---

## [v6.4.0] - 2026-11-23

### Added & Optimized
- **Runtime Defenses & Self-Improving Lifecycles**: Codified 24KB rule truncation guards, 20K token budgets, reviewer isolation, counterfactual step rollbacks, "Never Compact Mid-Task" context advisories, semantic `DESIGN.md` contracts, GPU-composited micro-interactions, and the 8-trap browser QA matrix.

---

## [v6.3.1] - 2026-11-22

### Added & Optimized
- **GitHub Launch Automation (`/github-craft`)**: Unified repository launch playbooks, automated Windows CI benchmark workflows, community health documentation, and strict numerical consistency gates.

---

## [v6.3.0] - 2026-11-21

### Added & Optimized
- **Public Open-Source Baseline**: Launched the standalone zero-dependency benchmark runner (26 baseline cases), lexical-first regex search hierarchy (saving ~1.5 GB RAM over local vector DBs), dual-gate MaxIM memory compaction, offline memory rehearsal, and 3-layer PRD-to-Engineering decomposition.

---

## [v6.0.0 - v6.2.0] - 2026-11-11 to 2026-11-16

### Added & Optimized
- **Engineering Sentinel & Tool Governance**: Introduced dedicated AppSec Sentinel veto gating, Universal Operational Invariants (Elephant-Goldfish review, MVBR < 50 lines, Call-Graph Reachability, Filesystem-First OpenAPI), Context Packets (`task-dag --consumes`), AST outline slicing, dynamic MCP profiling (<= 150 active tools), and automated QA webhook alerts.

---

## [v4.0.0 - v5.0.0] - 2026-10-29 to 2026-11-05

### Added & Optimized
- **Solo-First Core & Progressive Disclosure**: Standardized the high-speed Solo Primary Loop default, mandatory Step 0 skill ingestion, 4 UI States contract, 67% Turn-0 token diet, 100% English asset Language Boundary, and 5-stage production deployment safety.

---

## [v1.0.0 - v3.5.0] - 2026-10-23 to 2026-10-29

### Added (Foundational Research & Harness Primitives)
- **Core Harness Runtime**: Built pre-mutation file rewind snapshots, post-edit syntax watchdog hooks, step checkpoints, headless browser error probing, fast Rust directory scanning, persistent PowerShell sessions, dependency task DAGs, and skill invocation telemetry.
- **Research & Anti-Slop DNA**: Absorbed RRSI safety floors, two-pillar research decomposition, Socratic codebase derivation, 3-tier web fetch escalation, Foremerge semantic intent declarations, 8pt design scales, 3-pillar error microcopy, Bloom Filter cache defense, and the Anti-Yes-Man protocol.
