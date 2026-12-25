# Canonical Skill Router & System Directory (SSoT)

> Single Source of Truth mapping `/command` skills, Tier-2 archived skills, active/sleeping MCP servers, plugins, and verified `PATH` CLIs. Every active custom skill resides directly under `config/skills/<name>` for instant native slash autocomplete with zero duplicate folders or Turn-0 bloat.

---

## 1. Skill Harness (16 Intent-Based Active Turn-0 Skills)

> Authoring & lifecycle principles live in [`config/agent-principles.md`](file:///C:/Users/Luthfi/.gemini/config/agent-principles.md). Read it before adding or editing any skill, rule, or reference.

All 16 curated active Turn-0 skills reside directly in `C:\Users\Luthfi\.gemini\config\skills\<name>`:

| Slash Command / Skill | Primary User Intent | Canonical Directory | Unified Sub-Playbooks, Plugins & Laws |
| :--- | :--- | :--- | :--- |
| **`/antislop-code`** | Write, review/audit, debug, and refactor code, apps, scripts, SQL, & CI/CD | `config/skills/antislop-code` | Surgical MVBR coding, fullstack TS/API/backend/mobile, `api-contract-design`, `codebase-design`, `windows-powershell`, SQL profiling, read-only PR & app secure-coding review, runtime crash/click-path/`node_modules` debugging, co-loads `/antislop-ui` on frontend UI, `modern-web-guidance`, `chrome-extensions` |
| **`/antislop-ui`** | Design & build UIs, frontend craft, UX/responsive/a11y audits, & web motion | `config/skills/antislop-ui` | 2-Tier UI hub (Fast-Track `<= 12 KB` + Full System): W3C DTCG tokens, `DESIGN.md`, shadcn/ui, 24x24 icons, UI Optical Laws, single SSoT `laws-of-ux.md`, multi-device responsive/a11y/LCP audits, GSAP & scrollytelling web motion, `impeccable.cmd` |
| **`/heatmap-audit`** | Predict visual-attention heatmaps & score AOI hierarchy, fold focus, & CTA visibility | `config/skills/heatmap-audit` | Local OpenCV saliency prediction (spectral residual, Lab centre-surround, Haar faces, scroll/reading priors) + AOI percentile/Spearman scoring & annotated overlays for URLs, screenshots, and PDF/CV documents (heuristic prediction, not real eye-tracking) |
| **`/antislop-writing`** | Write/review copy, promo, CTAs, docs, & strip AI tropes/watermarks | `config/skills/antislop-writing` | Two-Pass Prose Workflow, 8-Criteria Humanization Rubric, Outcome-Driven CTAs, sole SSoT owner of invisible Unicode / AI watermark removal across text, code, and documents (`validate-prose.js`) |
| **`/mode-qa`** | System audits, unit/E2E tests, evidence, manuals, tutorial videos, Jira, & post-mortems | `config/skills/mode-qa` | 2-pillar Functional & Non-Functional audit matrices, BVA/EP, TDD, `@playwright/cli` E2E & Manual Step PDF/MP4 tutorials, Jira/Atlassian (`twg` CLI), SEV post-incident & blameless RCA reports |
| **`/mode-security`** | Security audits (app/API/Windows), leak hunts, SAST, & RAM/orphan-process defense | `config/skills/mode-security` | DeepSec Two-Pass Adversarial Audit, 7-Question False-Positive Gate, OWASP Top 10, AgentShield AI pipeline defense, secret/password/token leaks, supply-chain + OSS license/UU PDP compliance, Nuclei templates, Windows hardening, Windows/Node RAM leak profiling |
| **`/mode-creative`** | Create images, video, animation, GIF, 3D, editorial SVG diagrams, PPT/Office docs, brand, & logos | `config/skills/mode-creative` | Cloud-first 8GB RAM creative hub: 7-slot image prompts + mandatory `read_file` QC, Scene-First brand archetypes, OKLCH palettes, `svg-logo-audit.js`, SVG/Lottie animations, editorial diagrams & D3 (`references/diagram-design.md`), AI video (`gemini-omni-flash-api`), FFmpeg, Three.js/Genie 4 3D, on-demand `@officecli/officecli` (`.docx`/`.xlsx`/`.pptx`) |
| **`/explain`** | Teacher Mode: explain concepts simply directly to the user | `config/skills/explain` | Patient tutor POV (Guru -> User): ELI5 / baby-simple language, everyday analogies, 4-Layer Explanation Stack, Mermaid visuals, `generative_ui` |
| **`/just-it`** | Control response density (`auto`/`direct`/`brief`/`clear`) in plain, no-fluff language | `config/skills/just-it` | Context-adaptive concise output controller: default `auto` scales `direct` / `brief` / `clear`, eliminates filler/hedging to save output tokens, preserves natural layperson clarity + Auto-Clarity safety override (routes deep ELI5/diagrams to `/explain`) |
| **`/ai-guard`** | Guard tokens, compact context, manage AI memory, cache/temp/archive, & telemetry | `config/skills/ai-guard` | Turn-0 token diet, 4-step cache-forked compaction, SQLite FTS5 Context-Mode virtualization, Zed AST `--repo-map` pruning, `file-rewind.js` snapshots, `skill-usage.json` & `tier-manager.js` |
| **`/mode-manager`** | Create plans, PRDs/specs, task DAGs, worktrees, & manager-client alignment | `config/skills/mode-manager` | Cross-module `>= 5`-file gate, github/spec-kit SDD, tripartite scratchpads (`task_plan.md`/`findings.md`/`progress.md`), Raven parallel dispatch, worktrees, stakeholder/agreement translation & priority triage |
| **`/mode-scraper`** | Extract web, social media, GitHub repos, APIs, RSS, & datasets | `config/skills/mode-scraper` | 3-tier escalation: Reverse-API JSON / Jina -> Scrapling / Firecrawl -> dedicated Tier-3 Playwright scraping copy (`playwright-scraping.md`), `schema_validator.py`, vectorless tree RAG (zero CAPTCHA/anti-bot bypass) |
| **`/github-maker`** | Launch repositories: README, community health, CI gates, Changelog, & Releases | `config/skills/github-maker` | 7 Repository Pillars, Log-to-Spec README conversion, evergreen About/SEO topics, dynamic CI gates, automated verified Releases (shared with `social-media-specialist` for launch amplification) |
| **`/linkedin-maker`** | Plan, write, humanize, comment, reply, & publish LinkedIn updates/launches | `config/skills/linkedin-maker` | Hybrid API (`Publora`/`Apify`) + `browser` + draft-only LinkedIn workflows, hook formulas (F1-F20), founder angles (A1-A10), co-loads `/antislop-writing` & `/github-maker` with strict human approval gate |
| **`/threads-maker`** | Plan, write, humanize, reply, & publish Threads posts/multi-post threads | `config/skills/threads-maker` | Hybrid API (`Publora` auto-split/`Apify`) + `browser` + draft-only Threads workflows, `[MY TAKE]` grounding, soft-fold hooks, co-loads `/antislop-writing` & `/github-maker` with strict human approval gate |
| **`/deploy`** | Safe staged production deployments, DNS mutations, & handover | `config/skills/deploy` | 5-Step Lifecycle (`Detect -> Plan -> Approve -> Apply -> Verify`), mandatory human approval gate, direct-to-account Vercel/Supabase/Cloudflare/Stripe provisioning, `INFRASTRUCTURE.md` handover |

---

## 2. Tier-2 On-Demand Skills Archive (10 Skills + TWG Extensions, Zero Turn-0 Tax)
Stored in [`config/archive/skills/`](file:///C:/Users/Luthfi/.gemini/config/archive/skills/). Activate via `node C:\Users\Luthfi\.gemini\scripts\tier-manager.js skill-activate <name>` or reference directly by path in subagent briefs:
- **Evaluation & Reverse Engineering (3)**: `agent-judge` (charter arbiter & verification gate), `eval-harness` (grading pipelines & `pass^k`), `clone` (reverse-engineering & reconstruction).
- **Growth & Marketing (2)**: `claude-seo` (SEO/GEO audits), `marketing-skills` (CRO, landing value props, pricing).
- **Architecture & Tooling (5)**: `mcp-builder` (custom MCP servers in TS/Python), `domain-modeling` (DDD glossary & ADRs), `ai-native-cli-architect` (agent-friendly CLIs), `hook-development` (lifecycle hooks), `setup-pre-commit` (Husky/lint-staged).
- **Atlassian Companion Junctions**: `twg-extensions` (10 junctions pointing to `%APPDATA%\twg\skills\`).

---

## 3. MCP Servers Pool, Plugins & Verified `PATH` CLIs (`86 / 150` Active MCP Tools)

Run `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js status` to inspect live MCP counts. Park idle servers via `mcp-profile.js disable <name>` (schemas cached under `config/archive/mcp_archive/cached_schemas/`).

| Component | Type | Live Status | Primary Function & Toggle |
| :--- | :--- | :--- | :--- |
| **`agy-fast_fast`** | Plugin + MCP (3 tools) | Active | Safe read-only `batch_search`, `quick_outline`, `read_slices` |
| **`gemini-api_gemini-api-docs`** | Plugin + MCP (2 tools) | Active | Cloud Gemini API docs, CLI media, Omni Flash video, Genie 4 3D (`motion-3d-artist`) |
| **`modern-web-guidance-plugin`** | Plugin (2 skills) | Active | Up-to-date HTML/CSS/DOM/web standards & Chrome Extension MV3 guidance |
| **`obsidian-prism`** | UI Plugin (0 skills/MCP) | Active | Antigravity Optical UI & Motion suite (0 Turn-0 token cost; local UI sidecar) |
| **`supabase`** | MCP (36 tools) | Active | Live Supabase schema, migrations, logs (`mcp-profile.js disable supabase` when idle) |
| **`figcraft`** | MCP (25 tools) | Active | Figcraft / Figma canvas inspection (`mcp-profile.js disable figcraft` when idle) |
| **`supermemory`** | MCP (18 tools) | Active | Cross-session memory graph & document recall |
| **`context7`** | MCP (2 tools) | Active | Live official library & framework documentation lookup |
| **`atlassian-twg-cli`** | Plugin (`twg` CLI) | Disabled (On-Demand) | Jira/Confluence/Bitbucket (`twg` CLI); toggle ON in Customizations when needed |
| **`chrome-devtools-plugin`** | Plugin (7 skills) | Disabled (On-Demand) | Live DevTools heap/LCP/a11y debugging; toggle ON in Customizations when needed |
| **`figma`** | Marketplace Plugin | Not Installed | Install from Marketplace when direct Figma design-to-code canvases are needed |

- **Verified Global CLIs on `PATH`**: `gh` (GitHub), `twg` (Atlassian), `rg` (ripgrep), `ffmpeg`, `playwright` (Python) / `playwright-cli` (`@playwright/cli`), `yt-dlp`, `python`, `node`, `agy-exec`, `node-modules-inspector`. *(Note: `@officecli/officecli` is invoked on-demand via `npx`, not preinstalled on `PATH`.)*
- **Built-in Slash Commands**: `/goal`, `/compact`, `/schedule`, `/browser`, `/plan`, `/grill-me`, `/teamwork`, `/learn`, `/boost`.
