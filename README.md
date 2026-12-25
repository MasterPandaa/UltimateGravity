<div align="center">
  <img src="assets/banner.jpg" alt="UltimateGravity Banner" width="100%" />
  <br /><br />
  <h1>UltimateGravity</h1>
  <p><strong>Turn your AI coding agent into a verified, low-bloat engineering and creative team.</strong></p>
  <p><em>Built for Google Antigravity. Portable to Claude Code, Cursor, Codex, and Gemini CLI.</em></p>

  [![CI](https://github.com/MasterPandaa/UltimateGravity/actions/workflows/bench.yml/badge.svg)](https://github.com/MasterPandaa/UltimateGravity/actions/workflows/bench.yml)
  [![Release: v1.0.0](https://img.shields.io/badge/Release-v1.0.0-FF6D00.svg?style=flat-square)](CHANGELOG.md)
  [![Benchmarks: 27/27](https://img.shields.io/badge/Gates-27%2F27%20Behavioral%20(100%25)-success?style=flat-square)](benchmarks/)
  [![Roles: 7 Specialists](https://img.shields.io/badge/Roles-7%20Specialists-00C853.svg?style=flat-square)](config/agents/)
  [![Skills: 16 Active + 10 Tier-2](https://img.shields.io/badge/Skills-16%20Active%20%2B%2010%20Archive-4285F4.svg?style=flat-square)](config/SKILL_ROUTER.md)
  [![RAM Friendly: 8GB Ready](https://img.shields.io/badge/Host-8GB%20RAM%20Ready-607D8B.svg?style=flat-square)](#system-requirements)
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
</div>

---

## Why UltimateGravity? (And What Changes for Your Agent)

Raw AI models are smart, yet out of the box they still break real work: they say "done" without running checks, burn tokens on verbose filler, overwrite files without backups, load bloated tool lists on modest laptops, and repeat generic layouts and copy.

**UltimateGravity** wraps your model with a lean, measurable **harness**: rules, 7 specialist roles, 16 active skills (plus 10 parked on demand), 6 silent background hooks, and 27 automated behavioral gates.

> **Agent = Model + Harness**
> Swapping models gives incremental gains. Fixing verification, context diet, safety hooks, and routing changes how reliably every model ships.

### Concrete Impact on Your Day-to-Day Sessions

| Without UltimateGravity | With UltimateGravity (`v1.0.0`) | Real Impact |
| :--- | :--- | :--- |
| **"Fixed!" with broken code** — agent assumes edits work without running tests. | **Tool-first verification** — completion claims require fresh command output and exit code `0`. | Fewer broken commits and manual debugging loops. |
| **Token burn & filler walls** — chatty intros, raw log dumps, and 40+ active skills at Turn 0. | **Lean Turn-0 diet + `/just-it`** — `16/25` active skills, compact rules (`< 6.5 KB`), and auto-adaptive plain-language replies (`direct`/`brief`/`clear`). | Lower output tokens and faster reading without robotic grammar. |
| **Risky edits & leaked secrets** — accidental overwrites or `.env`/tokens captured in backups. | **Automatic `file-history` + secret guard** — pre-edit shadow snapshots with `.env`/JWT/Slack/Bearer blocking and one-command rollback. | Safe undo even outside Git repos. |
| **8GB RAM slowdowns** — local AI models, heavy daemons, or leftover temp folders stall Windows. | **Low-footprint discipline** — zero local LLM/diffusion weights, `<= 150` MCP tool cap, ~80 ms dev-server check, and 24-hour auto-housekeeping. | Smooth sessions on everyday laptops. |
| **Generic UI, weak copy & blind audits** — cookie-cutter templates, AI clichés, and guessing layout focus. | **Domain SSoT hubs** — two-tier UI craft (`antislop-ui`), prose & watermark gate (`antislop-writing`), and OpenCV attention heatmaps (`heatmap-audit`). | Cleaner interfaces, human prose, and evidence-backed reviews. |
| **Vendor lock-in** — prompts buried inside one tool's proprietary config. | **Portable Markdown + Node/Python** — standard `SKILL.md` modules, agent specs, and standalone scripts with `portable-export`. | Keep your workflow if you switch coding tools. |

---

## Built on Antigravity — Portable to Other Agents

UltimateGravity runs natively on **Google Antigravity** (full hooks, slash commands, subagents, and plugin integration). Because its skills, rules, and scripts are plain Markdown, Node.js, and Python, you can drop them straight into other coding tools:

| Tool | What Works Out of the Box | How to Map |
| :--- | :--- | :--- |
| **Google Antigravity** | **100% Native** (rules, hooks, 7 roles, 16+10 skills, MCP triggers, slash commands) | Use `full-merge` or `full-overwrite` |
| **Claude Code** | Rules, 16+10 `SKILL.md` playbooks, 7 agent prompts, CLI harness scripts | Copy `GEMINI.md` rules into `CLAUDE.md` and run `portable-export` |
| **Cursor / Windsurf** | Rules, skills, UI/code/QA playbooks, standalone verification scripts | Map `GEMINI.md` into `.cursorrules` / workspace rules via `portable-export` |
| **OpenAI Codex** | `AGENTS.md` + `SKILL.md` modules + Node/Python utilities | Run `portable-export` into `./.agents` (creates `AGENTS.md`) |
| **Gemini CLI** | Native `GEMINI.md` + skills + `bench-runner.js` / `file-rewind.js` | Run `core-only` or `portable-export` |

---

## Who is This For? (End-Users & Developers)

Whether you want a clearer daily assistant that gets straight to the point or a full engineering harness with release gates, pick the track that fits you:

| Audience | What You Get Immediately | Best Starting Commands |
| :--- | :--- | :--- |
| **End-Users, Solo Makers & Founders** | Plain-language answers with zero fluff, beginner-friendly visual explanations, landing/CV attention checks, brand/slide assets, and human-approved social drafts. | `/just-it`, `/explain`, `/heatmap-audit`, `/mode-creative`, `/linkedin-maker`, `/threads-maker` |
| **Frontend & Fullstack Developers** | Fast surgical edits, modern React/Next.js/API contracts, W3C design tokens, 4 UI states, and SQL profiling without over-engineering. | `/antislop-code`, `/antislop-ui`, `/deploy` |
| **QA Engineers & SDETs** | Functional + non-functional audit matrices, Playwright E2E workflows, live dev-server error probing, and strict release gating. | `/mode-qa`, `bench-runner.js run` |
| **Security & Ops Leads** | OWASP checks, secret/token leak defense, AI pipeline isolation criteria, supply-chain audits, and Windows RAM leak profiling. | `/mode-security`, `win-memory-profile.ps1` |
| **Data & Research Builders** | Escalating web/API extraction (JSON first, Scrapling/Playwright last), schema validation, and lean retrieval patterns. | `/mode-scraper`, `/ai-guard` |
| **Open-Source Maintainers** | High-converting READMEs, scannable changelogs, community health checks, and verified release tagging. | `/github-maker`, `/antislop-writing` |

---

## The 7-Role Autonomous Specialist System

By default, UltimateGravity stays in **Solo Mode** to keep token costs low on small edits (`1-3` files). When a task needs fresh context, parallel file ownership, or an adversarial check, it delegates to one of **7 specialist roles** (`config/agents/`):

```mermaid
flowchart LR
    Task["Incoming Task"] --> Mode{"Scope Check"}
    Mode -->|"1-3 files"| Solo["Solo Mode<br/>Lean & Fast"]
    Mode -->|"Large / Parallel / Audit"| Router{"Specialist Router"}

    Router -->|"Web, API, SQL"| Dev["fullstack-developer"]
    Router -->|"Tokens, Figma, UX"| Design["uiux-designer"]
    Router -->|"E2E & Release Gate"| QA["qa-engineer (Veto)"]
    Router -->|"AppSec & Leaks"| Sec["security-engineer (Veto)"]
    Router -->|"ETL & Scraping"| Data["data-engineer"]
    Router -->|"Video, 3D, Motion"| Motion["motion-3d-artist"]
    Router -->|"Launches & Social"| Social["social-media-specialist"]

    Solo & Dev & Design & Data & Motion & Social --> Gate{"QA & Security Veto"}
    QA & Sec --> Gate
    Gate -->|"Exit Code 0"| Done["Verified Output"]
```

- **`fullstack-developer`**: End-to-end web apps, APIs, databases, strict schemas, and clean layered edits.
- **`uiux-designer`**: Figma/Figcraft/Canva workflows, `DESIGN.md`, W3C DTCG tokens, 21 Laws of UX, WCAG contrast, and heuristic attention audits (`heatmap-audit`).
- **`qa-engineer`** *(Release Veto)*: Automated Playwright E2E, functional/non-functional matrices, usability/heatmap checks, and Go/No-Go gating. Cannot weaken tests to make runs green.
- **`security-engineer`** *(Release Veto)*: Secret/token leak hunts, OWASP reviews, injection checks, and Windows/Node memory leak diagnostics.
- **`data-engineer`**: Multi-tier scraping, relational/analytics modeling, SQL query plans, and ETL automation.
- **`motion-3d-artist`**: Cloud-first AI video/image generation (`gemini-api`), Three.js scenes, GSAP/SVG motion, and serialized FFmpeg post-processing tuned for 8GB RAM.
- **`social-media-specialist`**: LinkedIn and Threads drafts, repo launch amplification (`github-maker`), and humanized copy with mandatory human approval before live posting.

---

## Quickstart & Modular Installation (6 Profiles)

Choose exactly how much of UltimateGravity to install — from a lightweight 5-skill drop-in to the full autonomous operating system:

| Profile (`-Mode` / `--mode`) | What Gets Installed | Overwrites Existing? | Best For |
| :--- | :--- | :---: | :--- |
| **`full-merge`** *(Recommended)* | Rules, 7 roles, 16 active + 10 Tier-2 skills, 6 hooks, 18 harness scripts, plugins, and MCP template while keeping your existing setup | No (safe merge) | Adding UltimateGravity to an existing Antigravity install |
| **`full-overwrite`** | Same full stack, replacing conflicting files (creates automatic backup first) | Yes (backup first) | Fresh machine or clean reset |
| **`core-only`** | 7 roles, harness (`scripts/`, `hooks.json`, `benchmarks/`, `bin/`), and 16+10 skills (skips `GEMINI.md`, plugins, and MCP) | No | Teams keeping their own global rules and MCP servers |
| **`skills-only`** | Selected or all 16 active skills only (optional `-Skills` filter) | No | Dropping domain playbooks into an existing workflow |
| **`lite-essentials`** | 5 everyday essentials (`just-it`, `explain`, `antislop-code`, `antislop-ui`, `antislop-writing`) + `GEMINI.md` | No | Beginners and end-users wanting speed and clarity first |
| **`portable-export`** | Exports `AGENTS.md`, all 16 active + 10 Tier-2 `SKILL.md` skills, and 7 agent specs into `./.agents` (or custom `-TargetDir`) | No | Claude Code, Cursor, Windsurf, Codex, and Gemini CLI |

### Option A: CLI Installer (Windows PowerShell / macOS & Linux)

```powershell
# 1. Clone the repository
git clone https://github.com/MasterPandaa/UltimateGravity.git
cd UltimateGravity

# 2. Interactive installer (menu 1-6)
powershell -ExecutionPolicy Bypass -File .\install.ps1

# Or pick a profile directly:
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode full-merge
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode lite-essentials
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode core-only
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode skills-only -Skills "just-it,antislop-code,heatmap-audit"
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode portable-export -TargetDir .\.agents
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Mode full-overwrite -Yes

# macOS / Linux:
bash ./install.sh --mode full-merge
bash ./install.sh --mode portable-export --target ./.agents

# 3. Verify all 27 behavioral & integrity gates
node ~/.gemini/scripts/bench-runner.js run
# => Passed Cases: 27 / 27 (100.0%) | Regressions: 0 (Clean)
```

### Option B: Chat-Guided Agent Install

Ask your coding agent to install from this repository and tell it which of the 6 profiles you want (`full-merge`, `full-overwrite`, `core-only`, `skills-only`, `lite-essentials`, or `portable-export`). Agents reading this repo must confirm your profile choice before overwriting any existing `~/.gemini` files, run `install.ps1`/`install.sh` with `-Mode`/`--mode`, and verify with `node ~/.gemini/scripts/bench-runner.js run`.

*Restart your IDE or terminal after installation so updated rules, hooks, and PATH entries load.*

---

## Automated Verification & Benchmarks (`27/27`, `0` Doc-Lint)

Previous prompt benchmarks often reward matching words inside Markdown files. UltimateGravity `v1.0.0` removes all static prose-grep locks and enforces **27 strict `pass^k` behavioral, performance, and architectural integrity gates** via [`scripts/bench-runner.js`](scripts/bench-runner.js):

```text
=== RUNNING AGENT BENCHMARK & ARCHITECTURE GATE (pass^1) ===
📁 Suite: behavioral.jsonl (11 cases)            ✔ 11/11 PASS
   - behav-001..003: Sentinel idle < 800 ms, unreachable URL safety, hook empty-payload < 1000 ms
   - behav-004..007: hooks.json integrity, mcp-profile, tier-manager, token-optimizer latency
   - behav-008..011: validate-prose pass/fail cases, file-rewind fallback, ast-outline parsing
🏛️ Suite: architecture-integrity (16 live gates) ✔ 16/16 PASS
   - arch-001..004: Zero broken links, zero orphans/pyc, zero duplicates, L0 <= 60 lines & LF
   - arch-005..008: Zero dead shims/ghost keys, English governance, single UX/visual SSoT
   - arch-009..011: Security posture, live .env/JWT hook smoke test, Turn-0 budget (<= 6.5 KB)
   - arch-012..013: Live HTTP server sentinel test (200/Vite/500), silent 200 KB log rotation
   - arch-014..016: Dynamic syntax check (28 active JS scripts), zero retired routes, ref hygiene
======================================================
📊 SCORECARD: 27 / 27 Passed (100.0%) | Doc-Lint: 0 | Regressions: 0
```

Key runner protections:
- **Strict `pass^k`**: Every trial must pass (no flaky pass@k masking).
- **Anti-silent-deletion**: Removing any baseline gate fails unless `--allow-prune` is passed explicitly.
- **Clean-baseline persistence**: Failed runs never overwrite the last clean baseline in `history.json`.
- **Atomic writes & safe regex**: Corrupt history files are backed up automatically rather than silently wiped.

---

## ⚡ Command, Skill & CLI Cheatsheet

### 16 Active Tier-1 Skills (`config/skills/`)

| Group | Command | What It Does |
| :--- | :--- | :--- |
| **Clarity & Control** | `/just-it` | Adaptive concise replies (`auto`, `direct`, `brief`, `clear`) — zero fluff, plain language, Auto-Clarity safety override. |
| | `/explain` | Patient teacher mode with ELI5 summaries, analogies, and visual Mermaid diagrams. |
| | `/ai-guard` | Turn-0 token diet, context compaction, memory hygiene, telemetry auditing, and `file-rewind` workflows. |
| **Code & Architecture** | `/antislop-code` | Minimal-diff coding, API contracts, debugging, SQL profiling, PowerShell rules, and PR review. |
| | `/mode-manager` | Cross-module (`>= 5` files) specs, task DAGs, worktrees, and stakeholder alignment. |
| | `/deploy` | Safe staged production deploys (`Detect -> Plan -> Approve -> Apply -> Verify`) with mandatory approval. |
| **Design & Visual QA** | `/antislop-ui` | Two-tier UI craft (`<= 12 KB` Fast-Track + full DTCG/`DESIGN.md` systems), 21 Laws of UX, responsive/a11y audits, GSAP motion. |
| | `/heatmap-audit` | Local OpenCV visual-attention saliency heatmaps and AOI hierarchy/CTA scoring for URLs, screenshots, PDFs, and Office docs *(prediction, not real eye-tracking)*. |
| | `/mode-creative` | Cloud-first 8GB-RAM brand identity, SVG logos (`svg-logo-audit.js`), diagrams, AI image/video, Three.js, and decks. |
| **Verification & Security** | `/mode-qa` | Functional + non-functional audit matrices, TDD, Playwright E2E, tutorials, Jira (`twg`), and post-mortems. |
| | `/mode-security` | AppSec/OWASP reviews, secret/token leak hunts, AI pipeline isolation, supply-chain checks, and RAM leak profiling. |
| **Data & Writing** | `/mode-scraper` | 3-tier extraction (JSON/Jina -> Scrapling/Firecrawl -> Playwright) with schema checks (no anti-bot bypass). |
| | `/antislop-writing` | Copywriting, humanization rubric, Outcome-Driven CTAs, and SSoT invisible Unicode watermark removal. |
| **Growth & Social** | `/github-maker` | High-converting READMEs, SEO topics, community health, CI gates, changelogs, and verified releases. |
| | `/linkedin-maker` | Hybrid API/browser/draft LinkedIn posts and repo launches (strict human approval before publishing). |
| | `/threads-maker` | Hybrid API/browser/draft Threads posts and multi-post threads (strict human approval before publishing). |

### 10 Tier-2 On-Demand Archived Skills (`config/archive/skills/`)
Kept out of Turn-0 discovery until activated with `node ~/.gemini/scripts/tier-manager.js skill-activate <name>`:
- **Evaluation & Reverse Engineering**: `agent-judge`, `eval-harness`, `clone`
- **Growth & Marketing**: `claude-seo`, `marketing-skills`
- **Architecture & Tooling**: `mcp-builder`, `domain-modeling`, `ai-native-cli-architect`, `hook-development`, `setup-pre-commit`

### 6 Automatic Background Hooks (`config/hooks.json`)
- **`mcp-auth-keeper-safe.js`** (`SessionStart`): Checks MCP auth status on startup.
- **`file-history-hook.js`** (`PreToolUse`): Takes shadow backups before edits and blocks `.env`/JWT/Slack/Bearer snapshots.
- **`skill-telemetry-hook.js`** (`PreToolUse`): Tracks skill usage counts locally in `config/skill-usage.json`.
- **`unified-post-tool-hook.js`** (`PostToolUse`): Runs diagnostics (2 MB cap), leak alerts, watermark cleanup, and workspace indexing.
- **`browser-sentinel.js probe`** (`PostToolUse`): Checks local dev servers via parallel 150 ms TCP probe (~80 ms idle) and flags Vite/HTTP 500 errors.
- **`session-end-cleanup.js`** (`Stop`): Silently rotates logs (`> 200 KB`) and runs 24-hour rate-limited housekeeping (`file-history` 14d, `HeadlessEdge*` temp 48h, crashes 7d).

### On-Demand Harness Scripts (`scripts/` & `bin/`)

| Command / Script | Purpose |
| :--- | :--- |
| `node scripts/bench-runner.js audit\|run` | Run Turn-0 token hygiene audit and all 27 behavioral/integrity gates. |
| `node scripts/tier-manager.js status\|skill-activate\|skill-archive` | Inspect or swap Tier-1 and Tier-2 skills without deleting files. |
| `node scripts/mcp-profile.js status\|enable\|disable` | Keep active MCP tools `<= 150` by parking idle servers. |
| `node scripts/skill-telemetry.js list\|heatmap\|prune-ghosts` | Review skill usage and clean ghost keys from removed plugins. |
| `node scripts/token-optimizer.js audit` | Measure `GEMINI.md` and Turn-0 skill description budget. |
| `node scripts/file-rewind.js list\|diff\|restore\|undo-last` | Roll back local edits without Git history. |
| `node scripts/compact-log.js <log>` | Truncate logs `> 8 KB` to Head `4 KB` + Tail `1 KB` before reading into context. |
| `node scripts/ast-outline.js <file>` | Extract structural outlines from large source files. |
| `node scripts/workspace-indexer.js` | Maintain lightweight project file index (uses bundled `bin/fd.exe`). |
| `scripts/win-memory-profile.ps1` | Profile Windows/Node RAM usage and spot leak candidates. |
| `scripts/agy-exec.ps1` | Safe PowerShell execution wrapper for Windows automation. |
| `bin/fd.exe` | Fast native filesystem search used by `workspace-indexer.js`. |

---

## Codebase at a Glance

```text
UltimateGravity/
├── GEMINI.md                     # Lean global rules, guardrails, MCP triggers & density policy
├── config/
│   ├── agent-principles.md       # Authoring & lifecycle rules for skills and context files
│   ├── SKILL_ROUTER.md           # Single SSoT map (skills, archive, MCP pool, CLIs)
│   ├── hooks.json                # 6 lifecycle hook registrations
│   ├── mcp_config.template.json  # Secret-free starter template for remote MCP servers
│   ├── agents/                   # 7 specialist agent role profiles
│   ├── skills/                   # 16 active Tier-1 skills
│   └── archive/skills/           # 10 on-demand Tier-2 skills
├── scripts/                      # 18 active Node/PowerShell harness utilities & hooks
├── benchmarks/
│   ├── behavioral.jsonl          # 11 live behavioral & latency test cases
│   └── ab-eval/                  # Paired A/B evaluation helper
├── bin/fd.exe                    # Fast native file finder
├── tools/watermarks-remover/     # Local Unicode/watermark sanitizer
├── install.ps1 / install.sh      # 6-profile modular installers (Windows / macOS / Linux)
└── .github/workflows/bench.yml   # Windows Node 22 CI running audit + 27 gates
```

---

## Honest Scope, Caveats & System Requirements

- **Operating System**: Primary target is **Windows 10/11 (64-bit)** with PowerShell 5.1+ (built-in) or PowerShell 7+. `install.sh` supports macOS/Linux for rules, skills, and Node/Python scripts; Windows-only helpers (`win-memory-profile.ps1`, Office COM fallback in `heatmap-audit`, bundled `fd.exe`) are Windows-specific.
- **Runtimes**: [Node.js](https://nodejs.org) v18+ (CI runs Node 22) and [Python](https://python.org) 3.10+ (optional for watermark cleaning and `heatmap-audit`).
- **Hardware**: Tuned for standard **8GB RAM** laptops with no GPU/CUDA requirement (cloud APIs handle AI image/video/3D).
- **What `heatmap-audit` is NOT**: Local OpenCV saliency prediction is a heuristic indicator, **not** real eye-tracking or real click analytics. Validate live pages with real tools (e.g., Hotjar or Microsoft Clarity) once you have traffic.
- **No Unattended Publishing or Destructive Ops**: Deployments, destructive Git/DB commands, and live LinkedIn/Threads posts always require explicit human approval.

---

## Author & Community

Created and maintained by **[MasterPandaa](https://github.com/MasterPandaa)** under the [MIT License](LICENSE). Contributions, bug reports, and cross-platform improvements are welcome via issues and pull requests.

*Disclaimer: UltimateGravity is an independent open-source project by MasterPandaa and is not officially affiliated with or endorsed by Google.*
