# 📦 Antigravity Global On-Demand & Archive Registry (SSoT)

> Single Source of Truth (SSoT) untuk seluruh MCP Servers, Skills, dan Tooling yang berstatus **Sleeping / On-Demand** di dalam arsip. 
> Agen dan pengguna **DILARANG menginstal ulang dari internet** jika komponen sudah tersedia di arsip ini. Cukup jalankan perintah aktivasi satu baris untuk membangunkannya.

---

## 1. Sleeping MCP Servers Pool (`mcp-profile.js`)

Semua server MCP di bawah ini tersimpan rapi di [`config/archive/mcp_archive/cached_schemas/`](file:///C:/Users/Luthfi/.gemini/config/archive/mcp_archive/cached_schemas/) untuk mencegah *Tool Sprawl* (menjaga active tools tetap $\le 150$).

| Nama MCP | Jumlah Tools | Status Saat Ini | Kapan Dibutuhkan? | Perintah Aktivasi On-Demand (1 Baris) |
| :--- | :--- | :--- | :--- | :--- |
| **`vercel`** | 246 tools | 💤 Sleeping | Saat debugging serverless logs atau routing Next.js via MCP | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable vercel` |
| **`sentry`** | 73 tools | 💤 Sleeping | Saat investigasi distributed production crash dumps | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable sentry` |
| **`atlassian`** | 26 tools | 💤 Sleeping | Legacy MCP Jira (Kini diprioritaskan via `twg` CLI) | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable atlassian` |
| **`deepsource`** | 40 tools | 💤 Sleeping | Analisis statis kompleks enterprise | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable deepsource` |
| **`phoenix`** | 27 tools | 💤 Sleeping | Tracing & observabilitas evaluasi LLM | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable phoenix` |
| **`rea`** | 125 tools | 💤 Sleeping | Reverse engineering & AST extraction | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable rea` |
| **`data-agent-kit`** | 9 tools | 💤 Sleeping | Query GCP BigQuery / AlloyDB | `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable data-agent-kit-plugin_dak-notebook` |
| **`figma` (Plugin + MCP)** | 51 tools + 18 skills | 💤 On-Demand (Plugin Toggle) | Saat mengerjakan desain/kode dari kanvas Figma | Toggle ON/OFF via `[Figma](customization://figma)` di Customizations |

> **Untuk Menonaktifkan Kembali ke Mode Hemat**:
> ```powershell
> node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js disable <nama-server>
> ```

---

## 2. On-Demand Skills Archive

Disimpan di [`config/archive/skills/`](file:///C:/Users/Luthfi/.gemini/config/archive/skills/) untuk menjaga daftar skill aktif tetap lean (hemat token Turn-0).

### A. Ekstensi Terkurasi Atlassian TWG
Pilar inti `twg` (master), `twg-jira`, `twg-confluence`, dan `twg-setup` aktif secara permanen. Ekstensi khusus berikut disimpan di [`config/archive/skills/twg-extensions/`](file:///C:/Users/Luthfi/.gemini/config/archive/skills/twg-extensions/) dan dapat dihubungkan kembali jika ada proyek skala besar:
- `twg-agentic-search`, `twg-artifacts`, `twg-code-review`, `twg-context-discovery`, `twg-engineering-work`, `twg-jira-resolve-merged-work`, `twg-operational-health`, `twg-responsibility-routing`, `twg-space-creation`, `twg-status-rollups`.
- **Cara Aktivasi Cepat**:
  ```powershell
  cmd /c mklink /J "C:\Users\Luthfi\.gemini\config\skills\<name>" "C:\Users\Luthfi\AppData\Roaming\twg\skills\<name>"
  ```

### B. Multimedia & Domain Spesifik (On-Demand)
- **`d3-visualization`**: Diarsip untuk grafik data interaktif kompleks (terhubung dari `/diagram-design`).
- **`claude-seo`**: Diarsip untuk optimasi SEO website production.
- **`logo-design` / `rossark-motion` / `threejs` / `gsap-skills` / `ffmpeg-toolkit`**: Disatukan dan dipetakan ke 4 hub aktif intuitif (`/brandkit`, `/motion-design`, `/3d-design`, `/diagram-design`).
- **`officecli`**: Aktif di sistem lokal untuk manipulasi `.docx`, `.xlsx`, `.pptx` tanpa butuh LibreOffice.

---

## 3. Global Executables & CLI Registry (`antigravity/bin`)

Semua biner dan wrapper berikut terdaftar dalam `PATH` sistem dan dapat dipanggil langsung dari terminal PowerShell manapun:
- **`twg`**: Atlassian Teamwork Graph CLI (Jira, Confluence, Bitbucket, Rovo).
- **`slack-qa-notify`**: Dispatcher notifikasi pengujian QA otomatis ke Slack Webhook.
- **`gh`**: GitHub official CLI untuk issue, pull request, dan manajemen repositori.
- **`rg`**: RipGrep ultra-fast regex code search.
- **`agy-exec`**: Persistent shell execution engine.
- **`task-dag`**: Dependency task runner.
- **`node-modules-inspector`**: Audit dependensi `node_modules` (duplikat, ukuran, & *maintainers/publint*), mendukung mode CLI (`report`) dan MCP (`mcp`).

---

## 3B. Canonical Skills Structure (`config/skills/`)

Seluruh skill telah di-rename secara kanonik di [`config/skills/`](file:///C:/Users/Luthfi/.gemini/config/skills/) sehingga **langsung muncul di autocomplete popup `/` chat Antigravity**:
- **Harness Skills (24)**: `/fullstack`, `/code-review`, `/qa-audit`, `/antislop-code`, `/antislop-writing`, `/antislop-ui`, `/plan-project`, `/explain`, `/github-craft`, `/security-audit`, `/memory-audit`, `/tokencontext-audit`, `/ux-audit`, `/scraping`, `/deploy`, `/document-edit`, `/sql`, `/terminal`, `/clone`, `/jira`, `/brandkit`, `/motion-design`, `/3d-design`, `/diagram-design`.
- **Infrastructure Skills (6)**: `agent-judge`, `design-system`, `eval-harness`, `file-rewind`, `harness-distiller`, `playwright-cli`.
- **Built-in / Plugin / MCP Integrations (5)**: `/github`, `/gmail`, `/memory`, `/figcraft`, dan built-in slash commands Antigravity.
- Dokumentasi lengkap pemetaan dan hukum UX/UI tercantum di [`SKILL_ROUTER.md`](file:///C:/Users/Luthfi/.gemini/config/SKILL_ROUTER.md).

---

## 4. Upstream Meta-Catalogs & On-Demand Skill Discovery

Katalog eksternal ini berfungsi sebagai **rujukan penemuan on-demand** saat menghadapi pustaka atau SaaS pihak ketiga yang sangat spesifik. **Dilarang menginstal massal** ke dalam direktori skill aktif guna mencegah token bloat Turn-0:

| Katalog Eksternal | Cakupan & Fokus | Kapan Digunakan? | Link Rujukan |
| :--- | :--- | :--- | :--- |
| **`VoltAgent/awesome-agent-skills`** | 1,000+ official skills dari tim engineering (Better Auth, Resend, Stripe, Remotion, DuckDB, Expo, Cloudflare, Supabase) | Saat mengerjakan task integrasi pihak ketiga spesifik yang tidak tercakup dalam 10–25 skill aktif | [`VoltAgent/awesome-agent-skills`](https://github.com/VoltAgent/awesome-agent-skills) |

---

## 5. Curated Domain Expansion Backlog (`FUTURE_SKILLS_BACKLOG.md`)

Kandidat skill dan engine tingkat tinggi yang berada di luar domain *Quad-Role Engineering* aktif saat ini telah dikurasi dan dicatat dalam [`FUTURE_SKILLS_BACKLOG.md`](file:///C:/Users/Luthfi/.gemini/config/FUTURE_SKILLS_BACKLOG.md). 
Ketika ingin menginisialisasi domain atau sub-agent baru (misal: *Data Privacy Auditor, Offensive Red-Team, 3D Procedural Modeler, Enterprise Distributed Orchestrator, UI/UX Flow Researcher*), **tidak perlu mencari ulang dari internet**. Cukup baca katalog tersebut dan jalankan perintah instalasi satu baris yang disediakan.

