# Canonical Skill Router & System Directory (SSoT)

> Single Source of Truth mapping intuitive `/command` skills directly to canonical Harness Skills, Built-in Capabilities, Plugins, and MCP Servers. Every skill is directly located under `config/skills/<name>` for instant native Antigravity UI slash autocomplete with zero duplicate folders or Turn-0 bloat.

---

## 1. Skill Harness (Engineering & Workflow Core)

All 24 core harness skills reside directly in `C:\Users\Luthfi\.gemini\config\skills\<name>`:

| Slash Command / Skill | Primary Function | Canonical Directory | Unified Sub-Playbooks, Plugins & Laws |
| :--- | :--- | :--- | :--- |
| **`/fullstack`** | Write, refactor, and integrate fullstack code & APIs | `config/skills/fullstack` | TypeScript Pro, TanStack/SWR, Backend, Mobile Expo, 4 UI States, `modern-web-guidance`, `chrome-extensions`, `gemini-api` SDK suite, `file-rewind` |
| **`/code-review`** | Read-only PR, Git diff, and standards compliance review | `config/skills/code-review` | Dual-axis Standards & Spec review + `agent-judge` gate (never mutates feature code) |
| **`/qa-audit`** | 2-pillar system audits, TDD, E2E, UAT, usability, compatibility | `config/skills/qa-audit` | Unified with `playwright-cli`, `qa-inspector` (strict read-only inspection), `system-audit-matrix.md`, `compatibility-matrix.md`, `empirical-usability.md`, `agent-judge`, `eval-harness` |
| **`/antislop-code`** | Surgical minimal edits, zero code bloat or speculative abstractions | `config/skills/antislop-code` | MVBR (< 50 lines/file), zero narrative "what" comments, no TODO stubs (absorbs `karpathy-guidelines`) |
| **`/antislop-writing`** | Humanize text, docs, and copy; purge AI tropes & watermarks | `config/skills/antislop-writing` | Topic-Swap test, text hygiene, invisible Unicode sanitizer (absorbs `anti-slop`) |
| **`/antislop-ui`** | Visual UI craft, motion, typography, tokens, and design system | `config/skills/antislop-ui` | Complete UI hub: absorbs `design-system` (3-layer tokens, W3C DTCG, `DESIGN.md`, shadcn/ui, 24x24 icon system) + UI Optical Laws + 9-Pass UI Refactoring |
| **`/plan-project`** | Interactive discovery (`/grill-me`) + PRD, `DESIGN.md`, `SECURITY.md` | `config/skills/plan-project` | Tripartite file planning (`task_plan.md`, `findings.md`, `progress.md`), `file-rewind`, `/plan` (absorbs `task-dag`) |
| **`/explain`** | ELI5 clear explanations using diagrams, workflows, analogies, & visuals | `config/skills/explain` | `references/explain-eli5-visual.md` + Mermaid flow/anatomy + `generative_ui` + `image-generator` (absorbs `it-soft-skills`) |
| **`/github-craft`** | Repository launch docs, README, badges, SEO topics, Releases | `config/skills/github-craft` | 7 Repository Pillars & Community Health |
| **`/security-audit`** | App/API pentesting (OWASP), secret leak scan, Windows OS hardening | `config/skills/security-audit` | 7-Question False-Positive Gate, SkillSpector/Snyk supply-chain audit, `cookie-debugging` |
| **`/memory-audit`** | RAM leaks, Windows/Node process bloat, dev crashes, `node_modules` | `config/skills/memory-audit` | Attached `references/node-modules-inspector.md` (`node-modules-inspector` CLI) + `memory-leak-debugging` + `troubleshooting` (absorbs `diagnosing-bugs`) |
| **`/tokencontext-audit`** | Turn-0 token diet, context compaction, telemetry, memory pruning | `config/skills/tokencontext-audit` | 4-step compaction, Context-Mode FTS5 virtualization, Zed AST pruning, `eval-harness`, `harness-distiller` (absorbs `token-optimizer`) |
| **`/ux-audit`** | Multi-device layout, 21 Laws of UX heuristics, a11y, LCP experience | `config/skills/ux-audit` | Hardlinked `laws-of-ux.md` (Jon Yablonski / O'Reilly) + `a11y-debugging` + `debug-optimize-lcp` (absorbs `responsive-fixer`) |
| **`/scraping`** | Web, social media (Reddit/X/YouTube), RSS, & stealth extraction | `config/skills/scraping` | 3-tier escalation: Reverse-API JSON -> `scrapling` MCP/CLI -> `firecrawl` / `playwright-cli` (absorbs `agent-reach`) |
| **`/deploy`** | Safe staged production deployment across cloud providers | `config/skills/deploy` | Detect -> Plan -> Approve -> Apply -> Verify (Vercel, Supabase, Cloudflare, Stripe - absorbs `golive`) |
| **`/document-edit`** | Create/edit `.docx`, `.xlsx`, `.pptx`, PDF, and CSV documents | `config/skills/document-edit` | Headless `@officecli/officecli` standalone binary (absorbs `officecli`) |
| **`/sql`** | Execute, profile (`EXPLAIN ANALYZE`), and optimize relational SQL | `config/skills/sql` | Composite indexing, CTE/join tuning across Postgres, MySQL, SQLite (absorbs `sql-optimization`) |
| **`/terminal`** | Native Windows PowerShell/CMD scripting, quoting, & background jobs | `config/skills/terminal` | Object pipeline, UTF-8 anti-mojibake, `agy-exec.ps1` (absorbs `powershell-windows-patterns`) |
| **`/clone`** | Reverse-engineer and 1:1 replicate apps, UIs, binaries, or docs | `config/skills/clone` | Android, JS/Electron, native artifacts, runtime observation (`reverse-engineer-anything`) |
| **`/jira`** | Complete enterprise suite: Jira workitems, Confluence, PR review | `config/skills/jira` | Unified Atlassian & Enterprise Suite (`twg` CLI v1.4.4 commanding 14 companion engines) |
| **`/brandkit`** | Brand identity, SVG logos, OKLCH palettes, PPT/Canva decks | `config/skills/brandkit` | Unified brand hub (`logo-design`, `color-expert`, `ppt-master`, `style-archetypes`, `uiux-designer`) |
| **`/motion-design`** | Web animations, GSAP scroll, SVG mascots, AI video, & FFmpeg | `config/skills/motion-design` | Unified motion hub (`gsap-skills`, `motion-thinking`, `rossark-motion`, `ffmpeg-toolkit`, `gemini-omni-flash-api`) |
| **`/3d-design`** | Interactive 3D WebGL/R3F scenes, shaders, & cloud 3D worlds | `config/skills/3d-design` | Unified 3D hub (`threejs` with DPR <= 2 & disposal, `genie-4-live-world`, `figma-3d-transforms`, `img2threejs`) |
| **`/diagram-design`** | Editorial HTML/SVG architecture, ERD, sequence & dataviz diagrams | `config/skills/diagram-design` | Unified diagram hub (Swiss Grid, Blueprint CAD, Exploded Teardown, Dataviz, `d3-visualization`) |

---

## 2. Supporting Core Infrastructure Skills
- `agent-judge`: Runtime supervisor and charter arbiter (evidence grading, exit code verification).
- `eval-harness`: Evaluation-driven development harness (grading pipelines, pass@k, prompt regression).
- `file-rewind`: Continuous pre-mutation snapshot safety net (`file-rewind.js`).
- `harness-distiller`: Harness evolution & RRSI 5-gate filter ($L_0 \le 60$ lines).
- `playwright-cli`: Standalone Playwright headless automation suite (`@playwright/cli`, cross-cutting across QA, Scraping, and Fullstack).

---

## 3. Built-in, Plugin & MCP Integrations

| Slash Command / Feature | Integration Type | Primary Function | Canonical Target / Activation |
| :--- | :--- | :--- | :--- |
| **`/github`** | MCP + CLI | Git operations, PRs, Issues, commits, branches, code search | `github` MCP + `gh` CLI |
| **`/gmail`** | Plugin CLI | Read, search, draft, reply, and organize Gmail messages | `config/plugins/gmail/skills/gmail` (`gmail` Go CLI) |
| **`/memory`** | MCP Server | Persist key decisions, profiles, and conversation graphs | `supermemory` MCP |
| **`/figcraft`** | MCP Server | Connect and inspect Figma/Figcraft UI/UX design canvases | `figcraft` MCP (`node scripts/mcp-profile.js enable figcraft`) |
| **`figma` / `gemini-api`** | Plugins | Live Figma design/code & Cloud Gemini Video (`gemini-omni-flash-api`), 3D World (`genie-4-live-world`), Media CLI | Installed plugins (`uiux-designer` & `motion-3d-artist`) |

### Native Built-in Antigravity Platform Commands
- **Built-in Slash Commands**: `/goal`, `/compact`, `/schedule`, `/browser`, `/plan`, `/grill-me`, `/teamwork`, `/learn` (save rules/lessons), `/boost`.
- **Platform Mechanics**: `antigravity_guide`, `agy-customizations`, `automation`, `conversations`, `generative_ui`, `mcp-app-development`, `migrate-agent-settings`, `migrate-workflows`, `native_swarm`, `plugin`, `run-workflow`, `swarm_monitor`, `swarm_pane`, `ui-plugin-navigation`.

---

## 4. UX & UI Laws SSoT Attachment Matrix

| Law Set | Origin / Reference | Attached Canonical Locations |
| :--- | :--- | :--- |
| **21 Laws of UX** | Jon Yablonski / O'Reilly (`LawsOfUX.com`) | `ux-audit/references/laws-of-ux.md` (`/ux-audit`) & `design-system/references/laws-of-ux.md` (NTFS Hardlink SSoT) |
| **UI Optical Laws** | Concentric Radius, Tabular Nums, Orphan Wrap, 44px Hit Targets | `antislop-ui/reference/optical-interface-craft.md` (`/antislop-ui`) & `design-system/references/optical-interface-craft.md` (NTFS Hardlink SSoT) |
| **UI Craft & Anti-Slop Laws** | Craft Floor, Contrast >= 4.5:1, 9-Pass UI Refactoring | `antislop-ui/reference/craft-floor.md` & `antislop-writing/references/anti-ai-slop-guide.md` |

---

## 5. Autonomous Domain Expansion & Future Backlog Discovery

When user tasks require specialized capabilities outside the 20 active harness skills, the agent **autonomously inspects** [`FUTURE_SKILLS_BACKLOG.md`](file:///C:/Users/Luthfi/.gemini/config/FUTURE_SKILLS_BACKLOG.md) without requiring an explicit user prompt:

| Target Domain / Trigger Keywords | Autonomous Candidate | Quick Activation Path |
| :--- | :--- | :--- |
| **UI/UX App Flow Research** (onboarding, checkout, real screens) | `mobbin/skills` (Mobbin MCP) | `npx skills add mobbin/skills` |
| **Editorial SVG Diagrams** (publication-grade flows, architectures) | `cathrynlavery/diagram-design` | `npx skills add cathrynlavery/diagram-design` |
| **Mobile App Motion** (React Native / Expo gestures, Reanimated) | `emilkowalski/skills` (`animate-expo`) | `npx skills add emilkowalski/skills --skill animate-expo` |
| **3D Web & Game Models** (image to procedural TypeScript Three.js) | `img2threejs/img2threejs` | `npx skills add img2threejs/img2threejs` |
| **Programmatic AI Video** (automated React/code video generation) | `remotion-dev/skills` | `npx skills add remotion-dev/skills` |
| **Product Discovery & PRDs** (Jobs-to-be-Done, StoryBrand framing) | `wondelai/skills` (`jtbd`) | `npx skills add wondelai/skills --skill jtbd` |
| **Adversary Simulation** (multi-stage attack chains in isolated lab) | `BitterSecurity/Decepticon` | Deploy strictly in dedicated VM/sandbox |

