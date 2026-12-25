# CHANGELOG — UltimateGravity

All notable changes are recorded here as clean, scannable releases. History resets cleanly at **`v1.0.0`** as the initial public baseline for the rebuilt behavioral harness and cross-agent skill system.

---

## [v1.0.0] - 2026-12-26

### Highlights
Public baseline release turning Google Antigravity (and any compatible coding agent) into a disciplined, resource-friendly engineering and creative workspace backed by 27 live behavioral and integrity gates, 7 specialist roles, and a lean 16-skill Turn-0 catalog.

### Core Architecture & Specialist Agents
- **7-Role Autonomous Specialist System**: Shipped role profiles with disjoint responsibilities (`fullstack-developer`, `uiux-designer`, `qa-engineer`, `security-engineer`, `data-engineer`, `motion-3d-artist`, and `social-media-specialist`), giving QA and AppSec unilateral release veto power.
- **Lean Turn-0 Global Rules (`GEMINI.md`)**: Enforced hard safety guardrails, Default Solo Mode delegation discipline, 8GB RAM host caps (zero local LLM/diffusion weights), proactive triggers for all active MCP servers, and default auto-adaptive response density.
- **Single Routing SSoT (`config/SKILL_ROUTER.md`)**: Consolidated active skills, Tier-2 archive, sleeping MCP pool, plugin toggles, and verified CLI tools into one canonical routing map.

### Curated Skills & Workflows
- **16 Active Tier-1 Skills**: Delivered focused, 1-hop procedural hubs covering fullstack coding (`antislop-code`), two-tier UI/UX craft (`antislop-ui`), copywriting and AI watermark removal (`antislop-writing`), visual-attention saliency heatmaps (`heatmap-audit`), QA/E2E (`mode-qa`), security audits (`mode-security`), cloud-first creative media (`mode-creative`), planning (`mode-manager`), scraping (`mode-scraper`), deployment (`deploy`), GitHub launches (`github-maker`), LinkedIn/Threads publishing (`linkedin-maker`, `threads-maker`), token/context hygiene (`ai-guard`), beginner-friendly teaching (`explain`), and adaptive plain-language conciseness (`just-it`).
- **10 Tier-2 On-Demand Archived Skills**: Parked niche workflows (`agent-judge`, `eval-harness`, `clone`, `claude-seo`, `marketing-skills`, `mcp-builder`, `domain-modeling`, `ai-native-cli-architect`, `hook-development`, `setup-pre-commit`) outside Turn-0 discovery, activatable via `tier-manager.js`.
- **Adaptive Concise Mode (`just-it`)**: Added 4 density levels (`auto` default, `direct`, `brief`, `clear`) with plain-language clarity, tokenizer-safe rules, and automatic step-up to full unambiguous prose for security warnings and irreversible actions.
- **Visual-Attention Heatmap Audit (`heatmap-audit`)**: Added local OpenCV saliency prediction and AOI hierarchy scoring for URLs, screenshots, PDFs, and Office files (using Windows Read-Only macro-disabled Office COM or LibreOffice, with automatic Chromium/Edge fallback and UTF-8 safety).

### Verification, Safety Hooks & CLI Harness
- **27-Gate Behavioral Benchmark Runner (`bench-runner.js`)**: Replaced brittle prose-lock checks with strict `pass^k` verification across 11 live behavioral/performance cases (`behavioral.jsonl`) and 16 live architectural integrity gates (`arch-001` through `arch-016`), including dynamic JS syntax checks, live HTTP sentinel probing, secret-blocking smoke tests, and anti-silent-deletion baseline protection.
- **6 Silent Lifecycle Hooks (`config/hooks.json`)**: Wired automatic session auth checks, shadow-copy `file-history` snapshots with `.env`/JWT/Slack/Bearer blocking, skill telemetry tracking, post-edit diagnostics/watermark cleanup, parallel 150 ms TCP dev-server probing (~80 ms idle), and silent log rotation with 24-hour rate-limited housekeeping (14-day file-history, 48-hour stale `HeadlessEdge*` temp, and 7-day crash pruning).
- **18 Active Harness Scripts**: Trimmed dead utilities and shipped focused Node/PowerShell tools covering benchmarking, rollback (`file-rewind.js`), token auditing (`token-optimizer.js`), MCP toggling (`mcp-profile.js`), tier swapping (`tier-manager.js`), ghost-key pruning (`skill-telemetry.js`), log compaction (`compact-log.js`), AST outlining (`ast-outline.js`), and Windows RAM profiling (`win-memory-profile.ps1`).

### Cross-Agent Portability & Modular Installation
- **6 Modular Install Profiles**: Upgraded `install.ps1` and `install.sh` with `full-merge` (default safe merge), `full-overwrite`, `core-only`, `skills-only`, `lite-essentials`, and `portable-export` for adapting rules, agents, and `SKILL.md` playbooks to Claude Code, Cursor, Codex, and Gemini CLI.
- **GitHub Actions CI Gate**: Configured automated Windows Node.js 22 CI running both token hygiene audit and all 27 behavioral/integrity gates on every push and pull request.
