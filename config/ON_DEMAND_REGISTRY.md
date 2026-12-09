# Antigravity Global On-Demand & Archive Registry (SSoT)

> Single Source of Truth (SSoT) for all **Sleeping / On-Demand** MCP Servers, Skills, and Tooling stored in the local archive.
> Agents and users **MUST NOT reinstall from the internet** when a component is already available in this archive. Run the single-line activation command to wake it on demand.

---

## 1. Sleeping MCP Servers Pool (`mcp-profile.js`)

All MCP servers below are cached in [`config/archive/mcp_archive/cached_schemas/`](file:///C:/Users/Luthfi/.gemini/config/archive/mcp_archive/cached_schemas/) to prevent *Tool Sprawl* (keeping active tools $\le 150$).

| MCP Server | Tool Count | Current Status | When Needed | One-Line On-Demand Activation |
| :--- | :--- | :--- | :--- | :--- |
| **`vercel`** | 246 tools | Sleeping | Debugging serverless logs or Next.js routing via MCP | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable vercel` |
| **`rea`** | 125 tools | Sleeping | Reverse engineering & binary/AST extraction | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable rea` |
| **`sentry`** | 73 tools | Sleeping | Investigating distributed production crash dumps | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable sentry` |
| **`deepsource`** | 40 tools | Sleeping | Enterprise static code analysis | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable deepsource` |
| **`supabase`** | 35 tools | Sleeping | Live Supabase schema, migration, or project inspection | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable supabase` |
| **`firecrawl`** | 34 tools | Sleeping | Anti-bot crawling and structured web extraction | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable firecrawl` |
| **`phoenix`** | 27 tools | Sleeping | LLM evaluation tracing and observability | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable phoenix` |
| **`atlassian`** | 26 tools | Sleeping | Legacy Jira MCP (superseded by `twg` CLI / `/jira`) | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable atlassian` |
| **`figcraft`** | 19 tools | Sleeping | Inspecting Figcraft / Figma UI/UX canvases via MCP | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable figcraft` |
| **`scrapling`** | 13 tools | Sleeping | Stealthy headless scraping fallback | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable scrapling` |
| **`data-agent-kit`** | 9 tools | Sleeping | Querying GCP BigQuery / AlloyDB notebooks | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable data-agent-kit-plugin_dak-notebook` |
| **`openbrowser`** | 1 tool | Sleeping | Scripted browser automation fallback | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable openbrowser` |
| **`figma` (Plugin + MCP)** | 51 tools + 18 skills | On-Demand (Plugin Toggle) | Working directly on Figma design-to-code canvases | Toggle ON/OFF via `[Figma](customization://figma)` in Customizations |

> **Return a server to sleeping mode when finished**:
> ```powershell
> node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js disable <server-name>
> ```

---

## 2. On-Demand Skills Archive

Stored in [`config/archive/skills/`](file:///C:/Users/Luthfi/.gemini/config/archive/skills/) to keep the active Turn-0 skill list lean.

### A. Curated Atlassian TWG Extensions
Core Atlassian workflows are unified under `/jira` (`twg` CLI v1.4.4) and the `atlassian-twg-cli` plugin (`twg-setup`). Specialized companion extensions remain available in `%APPDATA%\twg\skills\` for large enterprise workspaces:
- `twg-agentic-search`, `twg-artifacts`, `twg-code-review`, `twg-context-discovery`, `twg-engineering-work`, `twg-jira-resolve-merged-work`, `twg-operational-health`, `twg-responsibility-routing`, `twg-space-creation`, `twg-status-rollups`.

### B. Multimedia & Specialized Domains (On-Demand)
- **`d3-visualization`**: Archived for complex custom data visualizations (routed via `/diagram-design`).
- **`claude-seo`**: Archived for production website SEO audits.
- **`rossark-motion` / `threejs` / `gsap-skills` / `ffmpeg-toolkit`**: Consolidated into the active creative hubs (`/brandkit` with native `svg-logo-audit.js`, `/image-craft`, `/motion-design`, `/3d-design`, `/diagram-design`).
- **`officecli`**: Active locally via `/document-edit` for headless `.docx`, `.xlsx`, and `.pptx` manipulation without LibreOffice.

---

## 3. Global Executables & CLI Registry (`antigravity/bin` & `.gemini/bin`)

All binaries and wrappers below are registered on the system `PATH` and invocable from PowerShell:
- **`twg`**: Atlassian Teamwork Graph CLI (Jira, Confluence, Bitbucket, Rovo).
- **`slack-qa-notify`**: Automated QA notification dispatcher for Slack Webhooks.
- **`gh`**: Official GitHub CLI for issues, pull requests, and repository management.
- **`rg`**: RipGrep fast regex code search.
- **`agy-exec`**: Persistent shell execution engine.
- **`task-dag`**: Dependency DAG task runner.
- **`node-modules-inspector`**: Dependency audit tool for `node_modules` (duplicates, bundle size, maintainers/publint), supporting CLI (`report`) and MCP (`mcp`) modes.

---

## 3B. Canonical Skills Structure (`config/skills/`)

All active custom skills reside canonically under [`config/skills/`](file:///C:/Users/Luthfi/.gemini/config/skills/) for instant `/` slash autocomplete (kept `<= 25` to avoid flat-library selection decay):
- **22 Active Curated Skills**: `/fullstack`, `/code-review`, `/qa-audit`, `/antislop-code`, `/antislop-writing`, `/antislop-ui`, `/plan-project`, `/explain`, `/github-craft`, `/security-audit`, `/memory-audit`, `/tokencontext-audit`, `/ux-audit`, `/scraping`, `/document-edit`, `/sql`, `/jira`, `/brandkit`, `/image-craft`, `/motion-design`, `/3d-design`, `playwright-cli`.
- **8 On-Demand Archived Harness Skills** (`node scripts/tier-manager.js skill-activate <name>`): `agent-judge`, `eval-harness`, `file-rewind`, `harness-distiller`, `deploy`, `clone`, `diagram-design`, `terminal`.
- **Built-in / Plugin / MCP Integrations (5)**: `/github`, `/gmail`, `/memory`, `/figcraft`, and native Antigravity built-in slash commands.
- **Research Principles & Routing SSoT**: [`agent-principles.md`](file:///C:/Users/Luthfi/.gemini/config/agent-principles.md) and [`SKILL_ROUTER.md`](file:///C:/Users/Luthfi/.gemini/config/SKILL_ROUTER.md).

---

## 4. Upstream Meta-Catalogs & On-Demand Skill Discovery

These external catalogs serve strictly as **on-demand lookup references** when a project requires a specific third-party library or SaaS integration. **Never bulk-install** into active skills to prevent Turn-0 token bloat:

| External Catalog | Scope & Focus | When to Use | Reference Link |
| :--- | :--- | :--- | :--- |
| **`VoltAgent/awesome-agent-skills`** | 1,000+ official engineering skills (Better Auth, Resend, Stripe, Remotion, DuckDB, Expo, Cloudflare, Supabase) | When tackling a specialized third-party integration outside the 29 active harness skills | [`VoltAgent/awesome-agent-skills`](https://github.com/VoltAgent/awesome-agent-skills) |
| **`google/skills`** | Official Google Cloud & developer ecosystem Agent Skills (Cloud Run, BigQuery, AlloyDB, GKE, IAM, Agent Platform) | On-demand only when a project targets Google Cloud services; install single skill via `npx skills add google/skills --skill <name>` (never bulk-install) | [`google/skills`](https://github.com/google/skills) |

---

## 5. Curated Domain Expansion Backlog (`FUTURE_SKILLS_BACKLOG.md`)

High-craft external candidates outside the active 6-Role Engineering + Creative Studio baseline are curated in [`FUTURE_SKILLS_BACKLOG.md`](file:///C:/Users/Luthfi/.gemini/config/FUTURE_SKILLS_BACKLOG.md).
Before searching the open web for a new domain capability (such as *Data Privacy Auditing, Offensive Red-Teaming, Mobile Expo Motion, Programmatic Video, or UI/UX Flow Research*), inspect that backlog and run the documented single-line activation command.
