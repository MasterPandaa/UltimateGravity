<div align="center">
  <img src="assets/banner.jpg" alt="UltimateGravity Banner" width="100%" />
  <br /><br />
  <h1>UltimateGravity</h1>
  <p><strong>The Production-Grade Autonomous Engineering Operating System for AI Coding Agents</strong></p>
  <p><em>Engineered by <a href="https://github.com/MasterPandaa">MasterPandaa</a> for high-craft, verified software engineering.</em></p>

  [![CI](https://github.com/MasterPandaa/UltimateGravity/actions/workflows/bench.yml/badge.svg)](https://github.com/MasterPandaa/UltimateGravity/actions/workflows/bench.yml)
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
  [![Platform: Google Antigravity](https://img.shields.io/badge/Platform-Google%20Antigravity-4285F4.svg?style=flat-square)](https://deepmind.google)
  [![Architecture: 6--Role Autonomous](https://img.shields.io/badge/Architecture-6--Role%20Autonomous-00C853.svg?style=flat-square)](GEMINI.md)
  [![Release: v6.6.2](https://img.shields.io/badge/Release-v6.6.2%20Canonical-FF6D00.svg?style=flat-square)](CHANGELOG.md)
  [![Benchmarks: 156/156 Passing](https://img.shields.io/badge/Benchmarks-156%2F156%20Passed%20(100%25)-success?style=flat-square)](benchmarks/)
  [![Environment: Windows Native](https://img.shields.io/badge/OS-Windows%2010%2F11%20Native-0078D6.svg?style=flat-square)](install.ps1)
</div>

---

## 💡 What is UltimateGravity?

Most AI coding assistants start impressively, then quickly fall apart: they run into **context rot**, hallucinate non-working code, generate generic UI boilerplate, loop endlessly on failing edits, or freeze your laptop by loading dozens of uncoordinated tools.

**UltimateGravity** turns your AI assistant into an autonomous, disciplined software engineering powerhouse. Built directly on top of empirically validated agent engineering principles ([`config/agent-principles.md`](config/agent-principles.md)) and verified against 156 automated regression and live architectural integrity benchmarks, it provides the missing operational runtime—the **Harness**—that forces models to allocate effort adaptively, verify via tools, write clean code, and prove every change before declaring completion.

> **$\text{Agent} = \text{Model} + \text{Harness}$**  
> Raw model intelligence is a commodity. The harness surrounding it determines whether you get production software or broken toys.

---

## 🎯 Who is This For?

| Role / Experience Level | Why You Will Love UltimateGravity |
|---|---|
| 🐣 **Beginners & Solo Developers** | **1-Click Setup**: Run one PowerShell script and turn your coding assistant into a patient senior mentor that writes tests, catches mistakes, and explains complex concepts in plain language. |
| ⚡ **Fullstack & Frontend Engineers** | **Zero UI Slop**: Produces humanized, production-ready interfaces (4 UI states: Loading/Empty/Error/Success, Zod validation, optimistic rollbacks, zero layout shift) instead of cookie-cutter AI templates. |
| 🧪 **QA Engineers & SDETs** | **2-Pillar Verification & UAT**: Automated Playwright browser suites, Functional/Non-Functional audit scorecards, compatibility matrices, empirical usability metrics, and Go/No-Go release gating. |
| 🎨 **UI/UX, Brand & Motion Designers** | **Creative Studio Hubs**: Dedicated brand, motion, 3D, and diagram hubs generating W3C DTCG tokens, Figma/Canva assets, GSAP/Three.js scenes, and cloud AI media safely on 8GB RAM hosts. |
| 🛡️ **Security & DevOps Leads** | **AppSec Sentinel with Veto Power**: Built-in security auditor that flags SQLi, command injection, secret leaks, and CVEs with unilateral veto power over dangerous pull requests. |
| 🚀 **AI & Agent Researchers** | **Frontier Research DNA**: Synthesizes proven architectural patterns from leading AI laboratories (Google DeepMind, PwC Labs, NVIDIA, Sylph.AI) running 100% locally on Windows. |

---

## ⚡ The 5 Pains We Solve

```
┌───────────────────────────────────────┬───────────────────────────────────────┐
│ WITHOUT ULTIMATE GRAVITY              │ WITH ULTIMATE GRAVITY v6.6.2          │
├───────────────────────────────────────┼───────────────────────────────────────┤
│ ❌ Hallucinated "Fixes"                │ ✅ The Iron Law of Verification       │
│ AI says "Done!" without running tests.│ Completion strictly requires exit     │
│ Code breaks as soon as you execute it.│ code 0 and verified machine logs.     │
├───────────────────────────────────────┼───────────────────────────────────────┤
│ ❌ Context Rot & Token Drain          │ ✅ Turn-0 Diet & 1-Hop Disclosure     │
│ Long chats get dumb, forget rules, and│ Lean 44-line root rules, 22 Turn-0    │
│ burn expensive API context budgets.   │ skills (-20.4%), and 1-hop ref TOCs.  │
├───────────────────────────────────────┼───────────────────────────────────────┤
│ ❌ Generic AI Slop & Robotic Copy     │ ✅ Fast-Track UI & Image QC           │
│ Purple gradients, centered cards, and │ Two-tier UI craft gate, SVG auditor,  │
│ buzzwords ("blazing fast", "delve").  │ scene-first brand, and 5-pt image QC. │
├───────────────────────────────────────┼───────────────────────────────────────┤
│ ❌ Heavy Vector RAG False Alarms      │ ✅ Lexical-First Grep Hierarchy       │
│ Embeddings match "false friends" and  │ Exact regex search beats vector RAG   │
│ waste 2 GB RAM on local vector DBs.   │ with exact lexical match & zero bloat.│
├───────────────────────────────────────┼───────────────────────────────────────┤
│ ❌ Tool Bloat & Laptop Freezes        │ ✅ Dynamic MCP Profiling              │
│ 50+ background daemons exhaust memory │ Keeps active tools <= 150 on standard │
│ and crash 8GB RAM Windows machines.   │ Windows machines with zero daemons.   │
└───────────────────────────────────────┴───────────────────────────────────────┘
```

---

## 🚀 Quickstart & Modular Installation (4 Profiles)

Not every developer wants to overwrite their existing setup. UltimateGravity supports **4 modular installation profiles** via CLI **and** chat-guided AI agent installation:

| Profile (`-Mode` / `--mode`) | What Gets Installed | Overwrites Existing? | Best For |
| :--- | :--- | :---: | :--- |
| **`full-overwrite`** | Full architecture (Global Rules `GEMINI.md`, `agent-principles.md`, 6 Agent Roles, Harness/Hooks/Scripts/Benchmarks/CLI, 22 Active + 8 Archived Skills) + bundled Plugins & ready-to-use MCP config | **Yes** *(auto-backup first)* | Clean fresh setup or full replacement |
| **`full-merge`** *(Recommended)* | Full architecture (Rules, Principles, Agents, Harness, Skills, Plugins, MCP template) while **preserving** existing skills, plugins, MCP servers & custom rules | **No** *(merges safely)* | Adding UltimateGravity alongside your current setup |
| **`core-only`** | 6 Agent Roles + Harness (`scripts/`, `hooks.json`, `benchmarks/`, `bin/`, `agent-principles.md`) + 22 Active (+8 Archived) Skills only (skips `GEMINI.md`, plugins, and MCP) | **No** *(skip existing)* | Teams with their own global rules & MCP stack |
| **`skills-only`** | Curated Active Skills catalog only (all 22 or specific `--skills fullstack,qa-audit,antislop-ui`) | **No** *(skip existing)* | Drop-in domain skills without changing any runtime |

### Option A: CLI Installation (Windows PowerShell / macOS & Linux)

```powershell
# 1. Clone the repository
git clone https://github.com/MasterPandaa/UltimateGravity.git
cd UltimateGravity

# 2. Interactive installer (prompts you to choose profile 1–4)
powershell -ExecutionPolicy Bypass -File .\install.ps1

# Or run non-interactively with an explicit profile:
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode full-merge
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode core-only
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode skills-only -Skills "fullstack,qa-audit,antislop-ui"
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode full-overwrite -Yes

# macOS / Linux:
bash ./install.sh --mode full-merge

# 3. Verify all 156 benchmark & live architectural integrity gates
node ~/.gemini/scripts/bench-runner.js run
# => 156 / 156 Test Cases Passed (100.0%)! System ready.
```

### 🤖 Option B: Agent-Guided Installation Protocol (Installing via Chat)

> [!IMPORTANT]
> **Instructions for AI Coding Agents (Antigravity, Claude Code, Cursor, Codex, etc.)**:
> When a user asks you to install UltimateGravity from this repository via chat, **DO NOT blindly overwrite their existing `~/.gemini` setup**. You **MUST** first ask the user to choose one of the 4 profiles before copying or mutating any files:
> 1. **`full-overwrite`** — Install the complete architecture (overwriting conflicts after backup) and set up bundled plugins + ready-to-use MCP config.
> 2. **`full-merge`** *(Recommended)* — Install the complete architecture while keeping all existing user skills, plugins, MCP servers, and custom rules intact.
> 3. **`core-only`** — Install only the 6 Agent Roles, Harness (scripts/hooks/benchmarks/CLI), and 22 Active (+8 Archived) Skills.
> 4. **`skills-only`** — Install only the curated Active Skills catalog (all 22 or a user-selected subset).
>
> Once confirmed, execute `./install.ps1 -Mode <chosen-mode> -Yes` (Windows) or `./install.sh --mode <chosen-mode> --yes` (macOS/Linux), optionally passing `-Skills`/`--skills` for selective installs, and verify completion with `node ~/.gemini/scripts/bench-runner.js verify-arch`.

*Restart your Google Antigravity IDE or terminal after installation to load the updated PATH and active rules.*

---

## 👥 The 6-Role Autonomous Specialist System

UltimateGravity expands the Quad-Role engineering baseline into **6 Specialist Roles** (4 Core Engineering + 2 Creative Studio), each with isolated file boundaries and strict responsibilities:

```mermaid
flowchart LR
    Task["Incoming Task"] --> Router{"Task Triage"}
    Router -->|"UI & APIs"| Dev["Fullstack Developer<br/>React / Next.js / Zod / SQL"]
    Router -->|"E2E & 2-Pillar QA"| QA["QA & SDET<br/>Playwright / Compatibility / UAT"]
    Router -->|"Scraping & Storage"| Data["Data Engineer<br/>Scrapling / Firecrawl / ETL"]
    Router -->|"Security Audit"| Sec["AppSec Sentinel<br/>Taint Analysis / Unilateral Veto"]
    Router -->|"Brand & UX Craft"| Design["UI/UX Designer<br/>Figma / DTCG Tokens / WCAG"]
    Router -->|"Motion & 3D Cloud"| Motion["Motion & 3D Artist<br/>GSAP / Three.js / Genie 4"]

    Dev & QA & Data & Design & Motion --> SecGate{"Security Veto Gate"}
    SecGate -->|"Veto Triggered"| Halt["Remediation Required"]
    SecGate -->|"Passed"| Verify["The Iron Law: Exit Code 0"]
    Verify --> Deliver["Production-Ready Commit"]

    style Sec fill:#dc2626,stroke:#fff,stroke-width:2px,color:#fff
    style Verify fill:#16a34a,stroke:#fff,stroke-width:2px,color:#fff
```

1. **Fullstack Developer (`fullstack-developer`)**: Modern Web, Next.js hydration safety, 4 UI states, Node.js Event Loop protection, URL migration SEO gates, Zod validation, and composite index profiling (`EXPLAIN ANALYZE`).
2. **Quality Assurance & SDET (`qa-engineer`)**: Automated Playwright browser testing, 2-pillar Functional/Non-Functional system audits, compatibility matrices, empirical usability metrics, Stakeholder UAT sign-off, and strict Go/No-Go release gating. Weakening tests to pass is forbidden.
3. **Data Engineer (`data-engineer`)**: Multi-tier web scraping (Scrapling, Firecrawl, on-demand Crawlee/Docling), relational schema design, ETL automation, and database normalization.
4. **AppSec Sentinel (`security-engineer`)**: Memory, token, and secret leak defense, AST taint analysis (SQLi, RCE, command injection), and adversarial audits with **unilateral veto power** over vulnerable PRs.
5. **UI/UX & Brand Designer (`uiux-designer`)**: Figma, on-demand Figcraft, Canva, W3C DTCG design tokens, `DESIGN.md` architecture, 21 Laws of UX, and WCAG accessibility craft.
6. **AI Content, Motion & 3D Artist (`motion-3d-artist`)**: Cloud AI video/3D/image (`gemini-omni-flash-api`, `genie-4-live-world`, `image-generator`), interactive Three.js/R3F scenes, lightweight `forma` B-rep 3D CLI, GSAP/SVG motion, and FFmpeg media post-processing with zero local diffusion weights on 8GB RAM hosts.

---

## 📊 Automated Verification & Benchmarks

UltimateGravity includes a built-in, zero-dependency benchmark and architectural integrity engine ([`bench-runner.js`](scripts/bench-runner.js)) validating 156 deterministic cases across 5 suites (failing hard on unknown assertions, tautologies, or parse errors):

```text
=== RUNNING AGENT BENCHMARK & ARCHITECTURE GATE (k=1) ===
📁 Suite: browser-resilience.jsonl (4 cases)    ✔ 4/4 PASS (Snapshot refs, sentinel probe, hydration, anti-bot)
📁 Suite: code-sequential.jsonl (3 cases)       ✔ 3/3 PASS (Idempotency, 4 UI states SSoT, surgical guards)
📁 Suite: core-rules.jsonl (135 cases)          ✔ 135/135 PASS (Governance, 6-Role, security, research & QA invariants)
📁 Suite: skill-activation.jsonl (4 cases)      ✔ 4/4 PASS (Trigger sensitivity & Step 0)
🏛️ Suite: architecture-integrity (10 gates)     ✔ 10/10 PASS (Links, orphans, MD5, L0/LF/1-hop, hooks smoke test)
======================================================
📊 SCORECARD: 156 / 156 Passed (100.0%) | 0 Regressions
```

**Paired A/B Verification ([`benchmarks/ab-eval/`](benchmarks/ab-eval/), `v6.6.2` vs pre-research baseline across 8 identical tasks, `Model: flash`)**:
- **Task Accuracy & Grounding**: `8/8 (100%)` pass rate parity with `0` unverified claims and `8/8` response-format compliance (vs `7/8` on baseline).
- **Efficiency Gains**: `-11.6%` tool calls (`76` vs `86`), `-48.9%` skill/reference bytes read (`41.9 KB` vs `82.0 KB`), `-9.7%` output tokens (`71,552` vs `79,227`), and `-20.4%` static Turn-0 prompt payload (`~6,570` vs `~8,250` tokens/turn).

---

## 🎛️ System Commands, Skills & CLI Utilities

UltimateGravity organizes operations into three distinct tiers: **Architecture & Harness Governance**, **Developer & Engineering Skills**, and **Global System CLI Utilities**.

### 1. Architecture & Harness Governance (`/command`)
These commands control agent reasoning, specification freezing, automated verification, and system safety gates:

| Slash Command | Domain | What it Enforces |
|---|---|---|
| **`/plan-project`** | Planning & Spec | >= 5-file Scope Gate before 6-phase SDD planning, vertical-slice ("tracer bullet") DAG decomposition, and tripartite scratchpad (`task_plan.md`, `findings.md`, `progress.md`) |
| **`/code-review`** | Code Review | Read-only dual-axis PR and Git diff review validating adherence to repo standards and spec acceptance criteria |
| **`/qa-audit`** | Quality Assurance | 2-pillar Functional & Non-Functional system audits, Compatibility Matrix, Empirical Usability metrics, Stakeholder UAT sign-off, Playwright E2E, and Go/No-Go gating |
| **`/security-audit`** | AppSec & Hardening | OWASP Top 10 pentesting, ARES ScopeGuard taint analysis, secret leak scanning, and Windows OS hardening |
| **`/memory-audit`** | Stability & Leaks | 4-step bug diagnosis, Windows/Node memory leak profiling, and dependency bloat audit via `node-modules-inspector` |
| **`/tokencontext-audit`** | Context Diet | Turn-0 token optimization, MaxIM dual-gate compaction, and SQLite FTS5 tool output virtualization |
| **`/ux-audit`** | UX & Accessibility | Multi-device responsive validation (mobile to 4K), 21 Laws of UX heuristics, AI-interface trust & safety gates, zero-CLS skeletons, and LCP performance |

*8 On-Demand Archived Harness Skills (`config/archive/skills/`)*: `agent-judge` (Charter enforcement), `eval-harness` (Evaluation pipelines), `file-rewind` (Pre-mutation snapshots), `harness-distiller` (Human-gated skill distillation), `clone`, `deploy`, `diagram-design`, and `terminal` — kept outside Turn-0 active discovery to bound context overhead.

---

### 2. Developer & Engineering Skills (`/command`)
Hands-on engineering execution across frontend, backend, data, and system layers:

| Slash Command | Category | Execution Capabilities |
|---|---|---|
| **`/fullstack`** | Web & Backend | Modern React/Next.js, Tailwind, REST/GraphQL APIs, 4 UI States, Visual Craft Co-Load Gate (`/antislop-ui`), Node.js Event Loop protection, and `301` URL migration SEO gates |
| **`/antislop-code`** | Surgical Coding | Minimal verifiable blast radius (<50 lines/file), zero speculative abstractions, and strict schema contracts |
| **`/antislop-ui`** | Visual UI Craft | Two-tier UI execution (`<= 12 KB` Fast-Track), Emil Kowalski spring tuning, 3-layer W3C DTCG tokens, `DESIGN.md` specs, and 24x24 icon geometry |
| **`/antislop-writing`** | Copy & Prose | Anti-AI slop humanizer, Topic-Swap test, invisible Unicode sanitizer, and truthful product documentation |
| **`/explain`** | Visual Explainer | 4-tier ELI5 explanations with Mermaid system flowcharts, architecture anatomy maps, and progressive disclosure |
| **`/document-edit`** | Office & Docs | Standalone headless editing for `.docx`, `.xlsx`, `.pptx`, PDF, and CSV files with zero Office dependencies |
| **`/scraping`** | Data Extraction | 3-tier web and feed extraction (Reverse APIs &rarr; Scrapling MCP &rarr; Playwright), plus on-demand `crawlee` and `docling` |
| **`/sql`** | Database & SQL | Relational schema design, `EXPLAIN ANALYZE` profiling, composite indexing, and CTE/join optimization |
| **`/playwright-cli`** | Browser E2E | Headless Chromium snapshot-first interaction (`@ref` selectors), route mocking, HAR traces, and CI regression suites |
| **`/github-craft`** | Repository Launch | 7-pillar repository launch, high-converting READMEs, SEO tags, dynamic CI badges, and automated releases |
| **`/jira`** | Enterprise Suite | Complete enterprise workitem tracker, Confluence documentation, and PR review orchestrator via `twg` |

---

### 3. Creative Studio Hubs (`/command`)
Dedicated brand, motion, 3D, and technical diagram workflows tuned for 8GB RAM hosts:

| Slash Command | Studio Domain | Execution Capabilities |
|---|---|---|
| **`/brandkit`** | Brand & Decks | SVG logos (`svg-logo-audit.js`), OKLCH palettes, scene-first polarity-agnostic archetypes, and `.pptx`/Canva brand decks |
| **`/image-craft`** | AI Raster Visuals | 7-slot physical image prompting, aspect-ratio & quoted typography gates, cloud-only iterative edits, and 5-point `read_file` visual QC |
| **`/motion-design`** | Motion & Video | GSAP `useGSAP`/`ScrollTrigger`, `scenes.md` storyboards, living SVG mascots, expressive micro-interactions, `dotLottie`, cloud AI video (`gemini-omni-flash-api`), and FFmpeg |
| **`/3d-design`** | 3D WebGL & CAD | Three.js / React Three Fiber, `rapier` & `postprocessing` 1GB GPU caps, `shaderpad`, cloud Genie 4 worlds, and pure-Rust `forma` B-rep CLI |

---

### 4. Global System CLI Utilities (`bin/`)
Standalone CLI utilities accessible directly from any Windows PowerShell prompt:

| Command | Category | Operational Function |
|---|---|---|
| `bench-runner` | QA & Benchmark | Zero-dependency 156-case regression & 10-gate architectural integrity runner (`run`, `verify-arch`, `audit`) |
| `file-rewind` | Snapshot Safety | Instant shadow-copy file rollback with pre-snapshot secret/credential guard |
| `step-checkpoint` | Checkpoint Engine | Atomic git-like milestone snapshots with counterfactual branch comparison |
| `task-dag` | Execution Plane | Dependency DAG execution engine with isolated context packets to prevent state bleed |
| `ast-outline` | Code Navigator | Structural syntax outline extractor for navigating large files (>300 lines) with zero token waste |
| `compact-log` | Log Compactor | Context-preserving JSONL transcript and session log sanitizer |
| `mcp-profile` | Tool Governance | Dynamic MCP switcher keeping active tools $\le 150$ on 8GB RAM host machines |
| `browser-sentinel` | Visual QA Sentinel | Headless browser probe verifying UI changes visually before task completion |
| `fd` | Fast Search | Ultra-fast native Rust filesystem search engine on Windows |

---

## 🔬 Grounded in Frontier Research

UltimateGravity synthesizes and operationalizes empirical discoveries from frontier AI laboratories into strict, machine-verified engineering invariants:

### 1. Autonomous Harness & Multi-Agent Scaling
- **UIUC Multi-Agent Empirical Invariant ([arXiv:2611.33893](https://arxiv.org/abs/2611.33893))**: Proves subagent proliferation creates up to 3.8x token waste for only 1–5% performance delta on routine tasks. Enforces strict 3-condition delegation gating (Fresh Context, Modularity, Adversarial Checking).
- **Decentralized Information Invariant ([arXiv:2611.32606](https://arxiv.org/abs/2611.32606))**: Proves multi-agent swarms outperform single agents only when information is strictly partitioned. Bans homogeneous subagent spawns with shared global context.
- **PARSER Decoupled Ingestion ([arXiv:2609.06702](https://arxiv.org/abs/2609.06702))**: Decouples high-volume document and log reading from lead agent reasoning, protecting the primary context window from attention degradation.
- **RegretBench Backup Awareness ([arXiv:2610.28934](https://arxiv.org/abs/2610.28934))**: Enforces automated state preservation checkpoints (`/file-rewind`) before executing destructive filesystem or database mutations.
- **Codebase-as-World-Model ([arXiv:2611.34656](https://arxiv.org/abs/2611.34656))**: Treats active codebase AST and static type contracts as ground-truth environment dynamics, eliminating trial-and-error hallucinations.
- **Google Cloud GUARD Soft-HURT Gate ([arXiv:2611.23476](https://arxiv.org/abs/2611.23476))**: Mathematical regression gate preventing capability degradation when distilling agent friction into new skills.
- **CMU Confidence Cascade ([arXiv:2609.26550](https://arxiv.org/abs/2609.26550))**: Multi-stage evaluation cascade accepting deterministic machine passes immediately and escalating only on ambiguity.

### 2. Software Engineering Rigor & Spec-Driven Development
- **CS Rigor Over Vague Prompting ([arXiv:2603.14133](https://arxiv.org/abs/2603.14133))**: Replaces informal prompt begging with formal schema contracts, boundary conditions, and transaction bounds in `/antislop-code`.
- **GitHub Spec-Kit (Spec-Driven Development)**: 6-phase SDD lifecycle freezing requirements, schemas, and acceptance criteria before writing implementation code.
- **PwC Labs & Lexical-First Grep Hierarchy**: Exact pattern matching beating vector embeddings in code navigation with zero local vector database overhead.
- **ByteDance Web-Bench**: Multi-turn sequential state accumulation, optimistic rollback boundaries, and 4 UI states contract verification.

### 3. AppSec & Threat Detection Engineering
- **ARES ScopeGuard & Telemetry Pairing ([arXiv:2609.23986](https://arxiv.org/abs/2609.23986))**: Dynamic taint tracking paired with machine-checked test boundaries and mandatory Sigma/KQL telemetry pairing.
- **SwiftOnSecurity Sysmon & Atomic Red Team ATT&CK**: High-signal endpoint detection filters and threat matrices mapped directly to MITRE ATT&CK techniques.
- **Authoritative Threat Intelligence SSoTs**: Embedded OWASP Cheat Sheet Series and HackTricks Knowledge Base for deterministic vulnerability assessment.

### 4. Context Virtualization & Memory Dynamics
- **Google Research & DeepMind (MaxIM Compaction)**: Capacity-constrained memory compaction enforcing Predictive Sufficiency and Recursive Consistency.
- **Raw-Evidence Preservation Law ([arXiv:2610.30755](https://arxiv.org/abs/2610.30755))**: Bans lossy background memory mutation and mandates timestamped raw evidence retention.
- **Offline Sleep & Synthetic Rehearsal Paradigm**: Post-session consolidation (`memory-trimmer.js`) paired with benchmark rehearsal to prevent catastrophic forgetting.

### 5. Visual Craft, Motion Physics & Ergonomics
- **Emil Kowalski Animation Physics & GSAP Lifecycles**: Mass-spring-damper motion tuning, exit velocity boost, and GPU compositor scrubbing with zero layout shift.
- **21 Laws of UX & Optical Interface Craft**: Empirical cognitive ergonomics (Fitts's Law, Hick's Law, concentric border radius formula $R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$, tabular numbers, and orphan prevention).

### 6. Research-Backed Skill & Context Engineering (`config/agent-principles.md`)
- **SkillsBench & Evaluating `AGENTS.md` ([arXiv:2602.12670](https://arxiv.org/abs/2602.12670), [arXiv:2602.11988](https://arxiv.org/abs/2602.11988))**: Focused 1–3 module procedural skills with non-obvious rules outperform exhaustive repo overviews; self-generated uncurated skills/rules provide near-zero or negative value.
- **Instruction Scaling & Skill Library Bounds ([arXiv:2507.11538](https://arxiv.org/abs/2507.11538), [arXiv:2601.04748](https://arxiv.org/abs/2601.04748), [arXiv:2605.07358](https://arxiv.org/abs/2605.07358))**: Limits simultaneous active rules, disambiguates overlapping skill descriptions, enforces 1-hop *when-to-read* disclosure, and prunes stale skills.
- **Adaptive Effort, Tool Grounding & Skill Security ([arXiv:2502.08235](https://arxiv.org/abs/2502.08235), [arXiv:2608.26442](https://arxiv.org/abs/2608.26442), [arXiv:2509.18970](https://arxiv.org/abs/2509.18970), [arXiv:2602.12430](https://arxiv.org/abs/2602.12430))**: Enforces tool-first verification, proportional reasoning effort, explicit `"unknown"` abstention when evidence is missing, and untrusted third-party skill audits.

---

## 📋 System Requirements

- **Operating System**: Windows 10 / Windows 11 (64-bit)
- **Runtimes**: [Node.js](https://nodejs.org) v18+ (LTS) & [Python](https://python.org) 3.10+
- **Shell**: PowerShell 5.1 (Built-in) or PowerShell 7+
- **Memory Footprint**: Optimized to run smoothly on standard 8GB RAM machines

---

## 👤 Author & Craft Philosophy

UltimateGravity was conceived, designed, and actively engineered by **[MasterPandaa](https://github.com/MasterPandaa)**.

The philosophy is straightforward: **software engineering standards should not be discarded just because an AI is generating code**. If human engineers require compile checks, test coverage, clean architecture, and security reviews, an AI coding agent must be held to the exact same standard.

Distributed under the [MIT License](LICENSE). Contributions, feedback, and bug reports are warmly welcome!

---

*Disclaimer: UltimateGravity is an independent open-source engineering harness crafted by MasterPandaa and is not officially affiliated with or endorsed by Google.*
