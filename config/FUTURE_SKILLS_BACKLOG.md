# 🚀 Curated Domain Expansion & Future Skills Backlog (SSoT)

> **Selective Quality SSoT**: A strictly filtered catalog of exceptional, high-taste external skills and tools for specialized future domains.
> 
> ### 🛡️ 4-Gate Admission Filter (Zero-Bloat Invariant)
> 1. **Laptop Resource Guard (Windows, 8GB RAM)**: Strict ban on heavy enterprise infrastructure (no Java Spring Boot microservice clusters, no local heavy inference servers, no multi-container Docker burdens). Everything must run lightweight on the Windows host.
> 2. **Indonesia & Global Relevance**: Must be globally applicable or relevant to Indonesia (strictly rejecting region-locked foreign laws like Brazil's LGPD; local privacy needs align with Indonesia's UU PDP No. 27/2022).
> 3. **6–12 Month Durability**: Repositories must rely on durable, mature ecosystems (e.g., Three.js, React Native/Expo, Remotion, Mobbin) rather than ephemeral hype scripts.
> 4. **High Craft & Architecture**: Only production-grade, battle-tested tools with high engineering taste.

---

## 1. Domain Backlog Matrix

| Domain | Candidate / Source | Key Capabilities | Host Overhead (8GB RAM Safe) | 6–12 Mo Durability | Fast 1-Line Activation |
|---|---|---|---|---|---|
| **UI/UX & Research** | **`mobbin/skills`**<br>[GitHub](https://github.com/mobbin/skills) | Production UI/UX flow search, real-world onboarding/checkout screen benchmarks via Mobbin MCP | 🟢 Zero RAM impact (Cloud API / MCP client) | ⭐⭐⭐⭐⭐ Industry standard design archive | `npx skills add mobbin/skills` |
| **UI/UX & Architecture** | **`cathrynlavery/diagram-design`**<br>[GitHub](https://github.com/cathrynlavery/diagram-design) | Publication-grade editorial SVG diagrams, user journey flows, and system architectures | 🟢 Pure HTML/SVG (Zero daemon, zero runtime) | ⭐⭐⭐⭐⭐ Standalone SVG vector standards | `npx skills add cathrynlavery/diagram-design` |
| **UI/UX & Spot Illustrations** | **`Devesh-Shirsath/spotkit`**<br>[GitHub](https://github.com/Devesh-Shirsath/spotkit) | Deterministic, minimal abstract UI-primitive SVG illustrations for empty states, feature cards, and docs | 🟢 Pure SVG geometry (Zero RAM, zero raster assets) | ⭐⭐⭐⭐⭐ Deterministic SVG design-system specs | `npx skills add Devesh-Shirsath/spotkit` |
| **Mobile & Web Motion** | **`emilkowalski/skills`**<br>[GitHub](https://github.com/emilkowalski/skills) | React Native & Expo motion (`animate-expo`, `gestures`, Reanimated springs) plus web motion craft (`animate`, `animation-performance`, `review-animations`) | 🟢 Markdown instructions only (Zero RAM) | ⭐⭐⭐⭐⭐ Standard Expo & Web motion patterns | `npx skills add emilkowalski/skills --skill animate-expo` |
| **Game & Audio SFX** | **`Leonxlnx/earshot`** + **`wyzowl/sfx-kit`**<br>[Earshot](https://github.com/Leonxlnx/earshot) / [SFX-Kit](https://github.com/wyzowl/sfx-kit) | CPU-only procedural sound effects (922 SFX designs, `.ogg`/`.wav`) via CLI/MCP, plus 320 `CC0-1.0` ready-to-mix SFX with JSON sync/dB metadata (`sfx-kit`) | 🟡 ~57 MB repo (`earshot`); `sfx-kit` external dataset only (Keep off Turn-0) | ⭐⭐⭐⭐ Open-source procedural & CC0 SFX | `npx skills add Leonxlnx/earshot` |
| **Game Developer (Web 3D)** | **`img2threejs/img2threejs`**<br>[GitHub](https://github.com/img2threejs/img2threejs) | Image-to-procedural TypeScript Three.js code generator; animation-ready `THREE.Group` without heavy GLTF binary blobs | 🟡 Lightweight Python CLI script when generating; zero runtime bloat | ⭐⭐⭐⭐ Mature Three.js & TypeScript stack | `npx skills add img2threejs/img2threejs` |
| **Cyber Security & DFIR** | **`BitterSecurity/Decepticon`**<br>[GitHub](https://github.com/BitterSecurity/Decepticon) | Adversary attack-chain analysis & multi-stage penetration simulation (recon, privesc, lateral movement) | 🔴 Requires isolated sandbox/VM (Do NOT run on host directly) | ⭐⭐⭐ High-value adversarial research | *Deploy strictly in isolated VM / sandbox* |
| **AI Video & Content Creation** | **`remotion-dev/skills`** + **`Remocn/remocn`** / **`staryone/motlab`** / **`dmtrkovalenko/fframes`**<br>[Remotion](https://github.com/remotion-dev/skills) / [Remocn](https://github.com/Remocn/remocn) / [Motlab](https://github.com/staryone/motlab) / [fframes](https://github.com/dmtrkovalenko/fframes) | Programmatic React video + 935 shadcn Remotion components (`@remocn`), non-React canvas `renderAt(t)` WebCodecs (`motlab`), or native Rust video rendering >30x faster without headless Chromium (`fframes`) | 🟡 Node.js/Chromium (`remotion`) or Rust CLI (`fframes`, on-demand) | ⭐⭐⭐⭐⭐ Industry-leading code-to-video & Rust renderers | `npx skills add remotion-dev/skills` / `npx skills add dmtrkovalenko/fframes` |
| **Project Manager & Strategy** | **`wondelai/skills` (Product)**<br>[GitHub](https://github.com/wondelai/skills) | Jobs-to-be-Done (JTBD), StoryBrand messaging, feature specification, and PRD structuring | 🟢 Markdown workflows only (Zero RAM) | ⭐⭐⭐⭐ Timeless product management frameworks | `npx skills add wondelai/skills --skill jtbd` |
| **Creative WebGL & Shaders** | **`MengTo/Skills` (`unicorn-studio`)** & **`paper-design/shaders`**<br>[GitHub](https://github.com/MengTo/Skills) / [Shaders](https://github.com/paper-design/shaders) | Interactive WebGL scene embeds, background shaders, zero-dependency canvas mesh gradients & liquid metal | 🟢 Markdown instructions & lightweight canvas (Zero RAM daemon) | ⭐⭐⭐⭐⭐ Production WebGL & Canvas standards | `npx skills add MengTo/Skills --skill unicorn-studio` |
| **Reverse Engineering & Windows Binaries** | **`duty1g/x64dbg-mcp-server`**<br>[GitHub](https://github.com/duty1g/x64dbg-mcp-server) | Native Zig MCP plugin for x64dbg; programmatically set breakpoints, inspect memory, dump registers, assemble instructions | 🟢 Zero-dependency Zig single binary (Zero daemon when idle) | ⭐⭐⭐⭐⭐ Premier Windows x64 debugger integration | `git clone https://github.com/duty1g/x64dbg-mcp-server` |
| **Data Science & Visual BI** | **`Kanaries/graphic-walker`** & **`pygwalker`**<br>[GitHub](https://github.com/Kanaries/graphic-walker) | Embeddable Tableau-alternative for web applications, natural language data visualization, and interactive Jupyter DataFrames | 🟢 Python package / React component (Zero background daemon) | ⭐⭐⭐⭐⭐ Open-source standard for visual BI | `pip install pygwalker` / `npm i @kanaries/graphic-walker` |
| **Performance & Systems (Hot-Path Rust)** | **`EL4CTEO/fast-anything`**<br>[GitHub](https://github.com/EL4CTEO/fast-anything) | Profiles Python/JS/TS/Go/Ruby/Java/PHP/C# apps, isolates CPU hot functions ($\ge 2\%$ runtime), and verifies Rust micro-ports with holdout call replay | 🟡 Rust binary (`cargo` build RAM used only during on-demand porting) | ⭐⭐⭐⭐⭐ Standard Rust FFI / PyO3 / napi-rs bindings | `npm i -g @el4cteo/fast-anything` |
| **Growth, CRO & Marketing** | **`coreyhaines31/marketingskills`**<br>[GitHub](https://github.com/coreyhaines31/marketingskills) | On-demand CRO, SEO audit, pricing, onboarding, analytics, and launch skills (install selectively per task with `--skill`, never bulk-load) | 🟢 Markdown instructions only (Zero RAM when invoked per skill) | ⭐⭐⭐⭐⭐ Comprehensive open-source growth catalog | `npx skills add coreyhaines31/marketingskills --skill <name>` |
| **React/CSS Animation Primitives** | **`ibelick/motion-primitives`** & **`akaieuan/trickle-UI-kit`**<br>[Motion-Primitives](https://github.com/ibelick/motion-primitives) / [Trickle](https://github.com/akaieuan/trickle-UI-kit) | Bundle-safe React/Tailwind UI motion (`motion-primitives`) and <1KB pure-CSS RSC-safe text animations (`trickle-UI-kit`, per-project copy/shadcn only) | 🟢 Per-project component dependency (Zero global agent bloat) | ⭐⭐⭐⭐⭐ Clean MIT React/Next.js primitives | Copy/install via shadcn registry per project |
| **Academic & Paper Auditing** | **`RobinaMirbahar/My-antigravity-research-skills`**<br>[GitHub](https://github.com/RobinaMirbahar/My-antigravity-research-skills) | Statistical & DOI verification (Wilson 95% CI, Fisher exact, Crossref/OpenAlex DOI audit, figure forensics) for research paper reviews | 🟡 ~16.8 MB repo; load selectively on-demand (Keep off Turn-0) | ⭐⭐⭐⭐ Antigravity-native research kit (`uv` PEP 723) | Install specific skill on-demand for paper audits |
| **Security & CVE Intelligence (MCP)** | **`mukul975/cve-mcp-server`**<br>[GitHub](https://github.com/mukul975/cve-mcp-server) | Correlates NVD, EPSS, CISA KEV, OSV.dev, and SSVC v2 via `triage_cve` (8 tools zero-key, outbound HTTPS only) | 🟡 Python FastMCP (28 tools; run on-demand only, keep off Turn-0 MCP pool) | ⭐⭐⭐⭐⭐ MIT-licensed multi-feed CVE orchestrator | Run on-demand via `uvx` / Python stdio MCP |
| **UI/UX & Custom Icons** | **`sergiobanhos/generate-icons`**<br>[GitHub](https://github.com/sergiobanhos/generate-icons) | Draws original design-system-matched SVG icon libraries (React/Vue/Svelte/RN) with UI sample verification first | 🟢 Markdown + lightweight Python scripts (Zero daemon) | ⭐⭐⭐⭐ MIT-licensed original SVG generator | `git clone https://github.com/sergiobanhos/generate-icons` (per-project) |
| **AI Supply-Chain & Model Audit** | **`Root0ne/gguf-radar`**<br>[GitHub](https://github.com/Root0ne/gguf-radar) | Static scan of `.gguf`, Safetensors, and PyTorch files for trailing malware & poisoned chat templates without loading weights | 🟢 Pure Python static parser (Zero GPU/RAM weight load) | ⭐⭐⭐⭐ MIT-licensed model-file scanner | `pip install gguf-radar` / `gguf-radar scan <model>` |
| **SEO & Analytics Intelligence (MCP)** | **`avansaber/seo-monster`**<br>[GitHub](https://github.com/avansaber/seo-monster) | Local, user-credential-driven read-first MCP for live Google Search Console, GA4, PageSpeed Insights, and Cloudflare | 🟢 Lightweight Python MCP (Run on-demand only, keep off Turn-0) | ⭐⭐⭐⭐ MIT-licensed live SEO analyst | `uvx seo-monster` / `pip install seo-monster` |
| **Motion & Short-Film Direction** | **`JamesDimachkie/make-the-film`**<br>[GitHub](https://github.com/JamesDimachkie/make-the-film) | 57-line causal-arc, workprint-first, and dual-verified short-film workflow for 2D code renderers + synced audio | 🟢 Markdown skill; CPU-safe with 2D (`Pillow`/`Cairo`/`ffmpeg`; avoid heavy 3D shaders locally) | ⭐⭐⭐⭐ Apache-2.0 minimal workflow | `npx skills add JamesDimachkie/make-the-film` |
| **Document Conversion & PDF Engine** | **`weavon/weavon`**<br>[GitHub](https://github.com/weavon/weavon) | Drop-in Pandoc 3.14 replacement in ~8.7 MB Rust binary: 52 in / 77 out formats, embedded PDF 1.7 (zero TeX), `--loss-report`, RAG chunker | 🟢 Single Rust binary (~8.7 MB; zero LaTeX/MiKTeX footprint) | ⭐⭐⭐⭐⭐ MIT / Apache-2.0 Pandoc parity | `cargo install weavon-cli` |
| **Self-Hosted VPS PaaS** | **`Dokploy/cli`** (`Dokploy/dokploy`)<br>[GitHub](https://github.com/Dokploy) | Remote VPS PaaS management (apps, DBs, Traefik HTTPS, S3 backups, rollbacks) via lightweight CLI or on-demand `Dokploy/mcp` | 🟢 CLI only on laptop (Never run Dokploy server/Swarm locally on 8GB RAM) | ⭐⭐⭐⭐⭐ Mature TypeScript VPS PaaS | Install `Dokploy/cli` for remote VPS |

---

## 2. Curated Domain Profiles

### A. UI/UX & Design Research
* **`mobbin/skills`**: Enables an AI agent to research production-proven UX patterns directly from top global and regional mobile/web apps. Solves the issue of AI inventing flawed or non-standard user journeys (e.g., OTP login, KYC identity verification, multi-step checkout).
  - *Activation*: `npx skills add mobbin/skills` (requires Mobbin API key).
* **`diagramdesign.dev`**: Generates publication-grade, editorial-quality diagrams in single-file inline SVG. Eliminates messy flowchart templates and heavy canvas tools.
  - *Activation*: `npx skills add cathrynlavery/diagram-design`

### B. Mobile Developer (iOS & Android)
* **`emilkowalski/skills` (`animate-expo` & `gestures`)**: Dedicated to React Native and Expo motion engineering. Enforces keeping animations off the JavaScript single thread (using `react-native-reanimated`), fluid touch tracking, drawer rubber-banding, and native haptic feedback.
  - *Activation*: `npx skills add emilkowalski/skills --skill animate-expo`

### C. Game Developer (Web 3D / Procedural Graphics)
* **`img2threejs`**: Converts concept art into procedural TypeScript Three.js models. Because the output is pure code rather than heavy binary 3D assets, it can be version-controlled in Git, diffed, and animated directly on the host with minimal disk footprint.
  - *Activation*: `npx skills add img2threejs/img2threejs`

### D. Cyber Security & Digital Forensics (DFIR)
* **`Decepticon` (Adversarial Simulation)**: Reserved strictly for authorized, isolated lab environments when evaluating system resilience against multi-stage adversary chains (lateral movement, privilege escalation).
  - *Host Guard*: Never run directly on the host Windows system. Run only in a dedicated virtual machine (Hyper-V / VirtualBox) or ephemeral cloud instance.

### E. AI Video & Generative Content Creator
* **`remotion-dev/skills`**: The canonical standard for programmatic video creation using React, CSS, and TypeScript. Enables agents to produce automated video content, dynamic product teasers, and data visualizations directly as MP4/WebM video files.
  - *Activation*: `npx skills add remotion-dev/skills`
* **`dmtrkovalenko/fframes` (`fframes-video`)**: MIT-licensed native Rust programmatic video renderer (>30x faster than Remotion without headless Chromium memory overhead), paired with an agent skill for fast iteration.
  - *Activation*: `npx skills add dmtrkovalenko/fframes` (install per-project when Rust-native rendering speed is preferred).

### F. Project & Product Manager
* **`wondelai/skills` (JTBD & PRD Frameworks)**: Selected specifically for structured product discovery—converting vague user requests into rigorous Jobs-to-be-Done (JTBD) customer problem statements, StoryBrand positioning, and clear acceptance criteria before coding begins.
  - *Activation*: `npx skills add wondelai/skills --skill jtbd`

### G. Creative WebGL & Interactive Canvas Shaders
* **`MengTo/Skills` (`web-design/unicorn-studio`)**: Curated by Meng To (DesignCode) for implementing interactive WebGL scenes, hero animations, and shader backgrounds. Enforces responsive canvas layering behind UI elements, mobile DPR scaling, frame-rate (FPS) caps, and WebGL context limits to prevent GPU crashes.
  - *Activation*: `npx skills add MengTo/Skills --skill unicorn-studio`
* **`paper-design/shaders`**: Zero-dependency HTML canvas shaders (`@paper-design/shaders-react`) for fluid mesh gradients, liquid metal, dot orbits, and dithering effects without heavy Three.js bundle overhead.
  - *Package*: `npm install @paper-design/shaders-react`

### H. Reverse Engineering & Windows Binary Analysis
* **`duty1g/x64dbg-mcp-server`**: A native Model Context Protocol (MCP) server written in Zig that bridges AI coding assistants directly to **x64dbg** on Windows. Allows autonomous or guided debugging: setting software/hardware breakpoints, stepping through disassembly, reading/writing process memory, register inspection, and instruction assembly without external heavyweight frameworks.
  - *Activation*: Build with Zig or download released `.dp64` plugin into x64dbg `plugins` directory; bind to local `127.0.0.1` MCP endpoint.

### I. Data Science & Visual BI Exploration
* **`Kanaries/graphic-walker` (`pygwalker`)**: An open-source, embeddable drag-and-drop data exploration tool (alternative to Tableau) for web apps and interactive Python notebooks (`pygwalker`). Enables users and data engineers to turn raw DataFrames into visual charts, multi-dimensional pivot tables, and visual BI dashboards with zero heavyweight server dependencies.
  - *Activation*: `pip install pygwalker` for Python/Jupyter or `npm install @kanaries/graphic-walker` for React web apps.

### J. Performance Engineering & Selective Rust Micro-Porting
* **`EL4CTEO/fast-anything`**: Profiles running applications across 12 languages (Python, JS/TS, Go, Ruby, Java, Kotlin, PHP, C/C++, C#, R), isolates pure CPU-bound hot functions ($\ge 2\%$ runtime), records real calls with held-out 1-in-5 validation traces plus edge cases (`NaN`, `±infinity`, `-0.0`, non-ASCII), and swaps verified Rust ports reversibly (`FAST_ANYTHING_DISABLE=1`).
  - *Host Guard*: Keep off Turn-0 active skills and active MCP pools; invoke CLI on-demand only when optimizing proven CPU bottlenecks (`rustup`/`cargo` required only during port compilation).
  - *Activation*: `npm i -g @el4cteo/fast-anything` (or `cargo install fast-anything`).

### K. Growth, CRO & Marketing Engineering
* **`coreyhaines31/marketingskills`**: Modular catalog of 50+ growth engineering, conversion rate optimization (CRO), SEO audit, pricing, onboarding, and launch skills.
  - *Host Guard*: Never bulk-install all skills into active Turn-0 config (anti-sprawl limit: 10–25 skills). Load only the single relevant `--skill <name>` on-demand per task.
  - *Activation*: `npx skills add coreyhaines31/marketingskills --skill <name>`.

### L. Bundle-Safe Frontend Animation & Text Primitives (Per-Project Only)
* **`akaieuan/trickle-UI-kit`** & **`ibelick/motion-primitives`**: Curated MIT-licensed frontend libraries for React/Next.js projects (`trickle-UI-kit` provides 47 pure-CSS <1KB text animations with zero runtime deps and 42 RSC-safe primitives; `motion-primitives` provides clean Tailwind + `motion` UI components).
  - *Host Guard*: Use strictly as per-project component references via copy-paste/shadcn registry; never clone full galleries into global agent config.

### M. Academic & Scientific Paper Auditing
* **`RobinaMirbahar/My-antigravity-research-skills` (`agy-research-kit`)**: Antigravity research plugin providing ablation statistical checks (Wilson 95% CI, Fisher's exact test), live Crossref/OpenAlex DOI metadata validation, and figure forensics.
  - *Host Guard*: Keep off Turn-0 active pool (16.8 MB repo with `.mp4`/`.pdf` demos); activate only when auditing academic papers or formal research benchmarks.

### N. On-Demand Security & CVE Intelligence MCP
* **`mukul975/cve-mcp-server`**: FastMCP server exposing 28 CVE intelligence tools across 24 feeds (`triage_cve` orchestrating NVD + EPSS + CISA KEV hard override + OSV.dev + SSVC v2; 8 tools zero-key, outbound HTTPS only).
  - *Host Guard*: Keep disabled from permanent Turn-0 MCP config (+28 tools against 150-tool cap); launch on-demand during intensive vulnerability triage.

### O. Custom Design-System Iconography (On-Demand)
* **`sergiobanhos/generate-icons`**: Reads project design tokens, fonts, and existing icons, renders a 6–8 icon sample inside a light/dark UI mock for visual sign-off, and then generates an original SVG icon library (React, Vue, Svelte, React Native, `sprite.svg`, `catalog.html`) without copying Lucide/Heroicons paths.
  - *Host Guard*: Keep off Turn-0 active skills (`SKILL.md` is 206 lines); clone or invoke per-project only when a custom icon set is needed.

### P. AI Model Supply-Chain Security (`gguf-radar`)
* **`Root0ne/gguf-radar`**: Static scanner for local and Hugging Face `.gguf` weights (plus Safetensors/PyTorch chat templates) that detects trailing binary malware and poisoned Jinja chat templates without executing or loading the model into RAM/VRAM, and rebuilds clean `.gguf` copies.
  - *Activation*: `pip install gguf-radar` then `gguf-radar scan <path-or-hf-repo>`.

### Q. Live SEO & Analytics Intelligence MCP (`seo-monster`)
* **`avansaber/seo-monster`**: Local, read-first Python MCP server that queries your own Google Search Console, GA4, PageSpeed Insights, and Cloudflare credentials without third-party SaaS dashboards.
  - *Host Guard*: Keep off permanent Turn-0 MCP config; launch on-demand during live SEO/analytics audits.

### R. Causal Code-to-Film Direction (`make-the-film`)
* **`JamesDimachkie/make-the-film`**: Compact 57-line agent skill teaching causal storytelling, proving the riskiest shot first, cutting a low-res synced workprint before full master rendering, and verifying exports by both telemetry and decoded frames.
  - *Host Guard*: Safe on 8GB RAM only for lightweight 2D code renderers (`Pillow`/`Cairo`/`NumPy` + `ffmpeg`); route volumetric 3D or heavy shaders to cloud GPUs.

### S. Lightweight Pandoc-Compatible Document & PDF Engine (`weavon`)
* **`weavon/weavon`**: Safe Rust single-binary replacement for Pandoc 3.14 supporting 52 input and 77 output formats (Markdown, HTML, DOCX, LaTeX, Notion/Confluence/GDocs) with an embedded PDF 1.7 engine (`PDF/A-2u`, `PDF/UA-1`), `--loss-report`, and RAG chunking without installing multi-gigabyte TeX distributions.
  - *Activation*: `cargo install weavon-cli` (complements `officecli` for cross-format conversion and TeX-free PDF builds).

### T. Remote VPS Self-Hosted PaaS (`Dokploy/cli`)
* **`Dokploy/cli` / `Dokploy/mcp`**: Controls remote VPS instances running [`Dokploy/dokploy`](https://github.com/Dokploy/dokploy) (Docker/Swarm apps, managed databases, Traefik SSL, S3 backups, rollbacks).
  - *Host Guard*: **Never** run the Dokploy server or Docker Swarm cluster locally on the 8GB RAM Windows laptop; keep `Dokploy/mcp` off Turn-0 (prefer `Dokploy/cli`) and enforce explicit user confirmation before any production deploy.


