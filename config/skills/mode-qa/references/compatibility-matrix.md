# Compatibility Testing Matrix Protocol

Risk-based, analytics-driven protocol for planning, executing, and reporting **Compatibility Testing** across desktop OSes, browsers/engines, viewports/devices, data/version upgrades, and network conditions. Prioritizes maximum real-world defect coverage with bounded combinations and honest reporting of unverified cells.

---

## Table of Contents
- [1. Core Principles](#1-core-principles)
- [2. 8-Step Workflow](#2-8-step-workflow)
- [3. Support Tier Policy](#3-support-tier-policy)
- [4. Matrix Pruning & Format](#4-matrix-pruning-format)
- [5. Desktop OS Compatibility](#5-desktop-os-compatibility)
- [6. Multi-Browser & Rendering Engine Strategy](#6-multi-browser-rendering-engine-strategy)
- [7. Resolution, Viewport & Device Confidence](#7-resolution-viewport-device-confidence)
- [8. Backward, Forward & Data Upgrade Compatibility](#8-backward-forward-data-upgrade-compatibility)
- [9. Network Condition Matrix](#9-network-condition-matrix)
- [10. Layered Case Design, Defect Triage & Reporting](#10-layered-case-design-defect-triage-reporting)
- [11. Quick Checklist](#11-quick-checklist)

## 1. Core Principles

1. **Full Cartesian matrices are infeasible.** `5 OS x 6 browsers x 8 viewports x 4 networks x 3 data versions = 2,880` cells. Prune via risk prioritization and pairwise reduction (§4).
2. **Analytics precede assumptions.** Base environment selection on product usage telemetry. When telemetry is absent, use public market share and explicitly label entries as assumptions.
3. **Use relative versioning with verification dates.** Never state "latest" version numbers from memory. Verify current versions against official release feeds/Can I Use/MDN BCD and record the check date; specify relative rules (*latest stable*, *latest -1*, *ESR/LTS*, *minimum supported*).
4. **Emulation ≠ real hardware.** DevTools responsive mode and OS emulators catch layout issues but miss native rendering, performance, virtual keyboard overlap, sensors, and OS quirks. Record the execution method and confidence level per matrix cell.
5. **Define "supported" in writing before testing (§3).** Without an explicit tier policy, pass/fail cannot be adjudicated.

---

## 2. 8-Step Workflow

| Step | Output |
| :--- | :--- |
| 1. Define scope & support policy | Support tier specification |
| 2. Gather usage telemetry | Environment distribution table |
| 3. Enumerate dimensions & values | Factor list |
| 4. Prune combinations | Risk-tiered + pairwise matrix |
| 5. Author test charters / scripts per layer | Smoke, critical-flow, and full test cases |
| 6. Execute (automated + manual) | Per-cell status & evidence |
| 7. Classify & triage defects | Severity + engine/OS isolation |
| 8. Report | Result matrix, residual risk & gaps |

If scoped to a single dimension (e.g. offline mode only), jump to that section while still stating minimum support policy and assumptions in one line.

---

## 3. Support Tier Policy

| Tier | Definition | Test Depth | Pass Criteria |
| :--- | :--- | :--- | :--- |
| **Tier 1 (Full Support)** | Covers majority traffic (~80% cumulative) or contractual targets | Full regression + critical flows, automated per build | Zero Blocker or Major defects |
| **Tier 2 (Supported)** | Significant share (~80%–95% cumulative) | Critical flows + smoke, automated daily or per release | Zero Blockers; Major allowed only with documented workaround |
| **Tier 3 (Best Effort)** | Long tail or legacy environments still business-relevant | Manual smoke per release | App does not crash/brick; graceful degradation acceptable |
| **Unsupported** | Outside support policy | Not tested | Clear warning/upgrade banner; never a silent blank screen |

Declare the product strategy upfront because it defines what qualifies as a defect: **Graceful Degradation** (core workflows remain usable on legacy targets) vs. **Progressive Enhancement** (baseline works everywhere; enhanced features activate where supported).

---

## 4. Matrix Pruning & Format

### 4.1 Dimensions

| Dimension | Representative Values |
| :--- | :--- |
| **Desktop OS** | Windows 11, Windows 10, macOS (latest, latest -1), Ubuntu LTS |
| **Browser / Engine** | Chrome (Blink), Edge (Blink), Firefox (Gecko: stable + ESR), Safari (WebKit) |
| **Viewport / DPR** | SSoT: `antislop-ui/reference/device-matrix.md` (320px–3840px) + DPR `1x, 2x, 3x` |
| **Network** | Normal, Slow 4G/Fast 3G, Slow 3G, High Latency, Packet Loss, Flaky, Offline |
| **Data / Version** | Clean install, `N-1`, `N-2` |

### 4.2 Pruning Pipeline (Apply in Order)

1. **Eliminate impossible combinations:** e.g., official desktop Safari does not exist on Windows/Linux.
2. **Risk scoring:** `Environment Score = Traffic Share × Feature Criticality × Defect History`. Allocate deeper coverage to top scores.
3. **Pairwise (all-pairs) reduction:** Cover every pair of values across any two dimensions at least once (tools: PICT, `allpairspy`). Force known high-risk combinations as explicit constraints/seeds.
4. **Equivalence classes & boundary ±1px:** Treat viewports inside the same CSS breakpoint range as one class; test 1px below and above each breakpoint boundary.
5. **Load separation:** Run functional UI checks cross-browser; run detailed network throttling primarily on Chromium (precise CDP control) plus one non-Blink engine check.

Always record **combination count before vs. after pruning** and the pruning method used.

### 4.3 Matrix Schema

`| ID | OS | Browser (Engine, Version) | Viewport/DPR | Network | Data Version | Tier | Depth (Smoke/Critical/Full) | Method (Auto/Emulator/Physical) | Status |`

Allowed cell statuses: **PASS**, **PASS with notes**, **FAIL**, **BLOCKED** (with reason), **NOT_TESTED**. Never leave a cell blank.

---

## 5. Desktop OS Compatibility

Check OS-level integration, not merely "launches without crashing":
- **Font rendering & anti-aliasing:** Verify font metrics do not truncate labels or break layout; validate fallback stacks.
- **OS DPI scaling & multi-monitor:** Test `100%`, `125%`, `150%`, `200%` (Windows) and Retina (macOS), including dragging windows across mixed-DPI displays.
- **Theme & accessibility modes:** Dark/Light parity, Windows High Contrast (`forced-colors`), `prefers-reduced-motion`.
- **Input & IME:** OS shortcuts (`Ctrl` vs `Cmd`), CJK/non-Latin IME composition, trackpad gestures, laptop touchscreens.
- **Filesystem & paths:** Path separators, case sensitivity (Linux vs Windows/default macOS), MAX_PATH limits, restricted filename characters, large upload/download.
- **Locale, timezone & formatting:** Decimal comma vs dot, 12h/24h clocks, Sunday vs Monday week start, DST/midnight boundaries.
- **OS security & permissions:** Camera/mic/notification permission dialogs; corporate firewall/AV interference with WebSockets or local ports.
- **Installed desktop apps:** Installer, auto-updater, clean uninstall, non-admin user execution, install paths containing spaces or non-ASCII characters; Linux X11 vs Wayland and packaging (deb/rpm/AppImage/Flatpak/Snap).

---

## 6. Multi-Browser & Rendering Engine Strategy

Three primary engines: **Blink** (Chrome, Edge, Opera, Brave), **Gecko** (Firefox), **WebKit** (Safari). On iOS/iPadOS, all third-party browsers embed WebKit — Chrome on iPhone does **not** test Blink.

### 6.1 Version & Toolchain Alignment

- Track latest stable and `latest -1` for evergreen browsers, plus Firefox ESR for enterprise users.
- Maintain a canonical `browserslist` config so Babel/PostCSS/Autoprefixer match the written support policy; enforce `eslint-plugin-compat` and `stylelint-no-unsupported-browser-features` as fast static gates.

### 6.2 High-Defect Browser Areas

| Area | Common Failure Modes |
| :--- | :--- |
| **CSS** | Flexbox `gap`, `:has()`, container queries, `subgrid`, `aspect-ratio`, `backdrop-filter`, `dvh/svh/lvh`, `position: sticky` inside `overflow` containers |
| **Forms** | Native `input[type=date/time/number]` widgets, autofill styling/events, constraint validation, `inputmode` |
| **JavaScript** | Untranspiled ES features, `Intl` formatting discrepancies, regex lookbehind, Web APIs (`structuredClone`, `ResizeObserver`) |
| **Media** | Video/audio codecs (H.264, VP9, AV1, HEVC), autoplay policies, WebP/AVIF support |
| **Storage & Privacy** | `localStorage`/IndexedDB quotas & eviction, private browsing limits, third-party cookie blocking, Safari ITP |
| **Security** | CORS preflight, `SameSite` cookies, CSP, mixed content, Permissions-Policy |
| **Events & Focus** | Scroll chaining/overscroll, `passive` listeners, pointer vs touch events, `:focus-visible` ring consistency |

### 6.3 Execution & Windows Host Caveat

- **Playwright** covers Chromium, Firefox, and WebKit via one API, but **Playwright WebKit is not native Safari**.
- **Windows Host Rule:** Native macOS/iOS Safari cannot run locally on Windows. Any Safari support claim must be verified on real macOS/iOS hardware or a cloud device farm (BrowserStack, Sauce Labs, LambdaTest); otherwise mark Safari cells `UNVERIFIED` or `BLOCKED (requires macOS/device farm)`.
- **Visual regression:** Maintain separate screenshot baselines per `(browser, viewport)` pair rather than one global baseline.

---

## 7. Resolution, Viewport & Device Confidence

- **Single Source of Truth for viewports:** Follow [`antislop-ui/reference/device-matrix.md`](file:///C:/Users/Luthfi/.gemini/config/skills/antislop-ui/reference/device-matrix.md) (`320px` to `3840px`, foldables, TV, `75%/100%/150%/200%/400%` zoom, safe areas, `44×44px` tap targets).
- **Distinguish CSS px vs DPR:** Layout bugs depend on CSS viewport width/height (including short `768px`-tall laptops with browser chrome and virtual keyboards); image sharpness depends on DPR (`1x/2x/3x`).
- **Hover-free parity:** Every hover-only tooltip, menu, or preview must have a tap/keyboard equivalent; verify touch gestures do not collide with OS swipe-back or pull-to-refresh.

| Execution Method | Catches | Misses |
| :--- | :--- | :--- |
| **DevTools Responsive Mode** | Basic layout, breakpoints, CSS overflow | Real engine rendering, CPU/GPU perf, virtual keyboard |
| **OS Emulator / Simulator** | OS chrome, mobile layout, most lifecycle flows | Real thermal/network perf, sensors, camera, battery |
| **Physical Device** | Real-world rendering, touch/IME, hardware quirks | High setup/maintenance cost |

---

## 8. Backward, Forward & Data Upgrade Compatibility

Most costly compatibility failures happen during upgrades because user state is at stake.

### 8.1 Mandatory Scenarios

| Scenario | Verification |
| :--- | :--- |
| **In-place upgrade (`N-1 → N`)** | Install `N-1`, seed realistic state, upgrade to `N`, verify zero data loss & functional integrity |
| **Skip-version upgrade (`N-2 → N`)** | Verify chained migrations work without forcing intermediate steps |
| **Clean install** | Baseline comparison |
| **Downgrade / rollback** | Can `N-1` read migrated state? If not, verify explicit guard/warning & pre-migration backup |
| **Forward compatibility** | Older reader parsing newer payload/file ignores unknown fields safely without crashing |
| **Client-server skew** | Old client vs new server and new client vs old server during canary/blue-green rollouts |
| **API & file contracts** | Removed/retyped fields, new enum values, changed defaults, import/export cross-version files |
| **Client storage & SW cache** | Legacy `localStorage`, IndexedDB, cookies, and Service Worker caches must not break `N` ("open old tab" scenario) |
| **DB schema migrations** | Idempotency, resumability after mid-migration failure, lock duration on large tables |

### 8.2 Verification & Fixtures

- Seed fixtures with nulls, Unicode/emoji, extreme string lengths, boundary numbers, cross-timezone dates, legacy inconsistent records, and anonymized production-scale volumes.
- Archive prior release builds and state snapshots to keep upgrade tests reproducible.
- Compare pre/post record counts, column checksums, foreign keys, user preferences, and active sessions; simulate mid-migration process kill / network drop and verify clean recovery.

---

## 9. Network Condition Matrix

### 9.1 Network Profiles

| Profile | Approximate Parameters (Record Exact Tool Values) |
| :--- | :--- |
| **Normal** | Unthrottled baseline |
| **Slow 4G / Fast 3G** | ~1.6 Mbps down, 750 kbps up, ~150 ms RTT |
| **Slow 3G** | ~400 kbps down/up, ~400 ms RTT |
| **High Latency** | 500–2000 ms RTT, normal bandwidth |
| **Packet Loss** | 1%–10% dropped packets |
| **Flaky / Intermittent** | Random connect/drop cycles, high jitter |
| **Offline & Transitions** | Zero connectivity; `online → offline → online` mid-action; Wi-Fi ↔ cellular handoff |
| **Captive Portal** | Connected interface redirecting responses to a login page |

### 9.2 Scenarios & Tools

- **Scenarios:** Initial load blocking assets; **mid-write disconnect idempotency** (form/payment retry must not double-submit or lose user input); timeouts & exponential backoff; offline cache + queue + **conflict resolution**; Service Worker cache-update strategy; WebSocket/SSE message ordering & reconnect; resumable large uploads/downloads; adaptive media / `Save-Data`.
- **Tools (Windows-prioritized):**
  - **Playwright / CDP (`Network.emulateNetworkConditions`)**: Automated Chromium throttling & offline simulation.
  - **Windows host OS-level:** `Clumsy` (packet loss, lag, reorder, drop) or proxy fault injection (`mitmproxy`, `Toxiproxy`). *(For macOS/Linux CI runners: Network Link Conditioner / `tc + netem`.)*
  - Always verify critical mobile/field workflows on real cellular networks, as browser throttling does not emulate carrier NAT or cell handoffs.

---

## 10. Layered Case Design, Defect Triage & Reporting

### 10.1 Three Coverage Layers

1. **Smoke (all matrix cells):** App loads, zero critical console errors, main navigation & auth succeed.
2. **Critical Flows (Tier 1 & 2):** 3–7 core business workflows with explicit pass criteria and documented **acceptable differences** (e.g., native `<input type="date">` chrome may differ; semantics/functionality must match).
3. **Full / Exploratory (Tier 1 high-risk cells):** Complete regression, a11y, visual baselines, and performance checks.

### 10.2 Defect Classification & Triage

| Severity | Definition | Example |
| :--- | :--- | :--- |
| **Blocker** | Critical flow cannot complete in Tier 1/2 | Checkout submit unresponsive in Safari |
| **Major** | Core feature broken or wrong data, difficult workaround | Table clipped at `768px`; upgrade drops preferences |
| **Minor** | Functional, degraded layout or ergonomics | Misaligned spacing, blurry `1x` icon |
| **Cosmetic** | Negligible visual variance | Slight box-shadow difference |

Record exact environment (`OS+version`, `browser+version+engine`, `viewport/DPR`, `network`, `data version`), repro steps, console/network logs, and cross-environment reproduction: **single-engine failures** isolate CSS/JS/API compatibility bugs, whereas **all-environment failures** are general functional defects.

### 10.3 Report Structure & Integrity

1. Executive Summary (Go / Go-with-risk / No-Go, ≤ 5 lines)
2. Support Policy & Telemetry Sources (with date)
3. Dimensions, Values & Pruning Summary (combinations before vs. after)
4. Result Matrix (status + execution method per cell)
5. Defects by Severity & Affected Environments
6. Upgrade / Data Migration Results (pre/post comparison)
7. Network Profile Results (exact tool parameters & findings)
8. Residual Risk & Explicitly Untested Cells (Tier 3, pruned cells, real Safari if unrun)
9. Recommendations (fixes, polyfills, support-policy updates)
10. Appendix (scripts, configs, traces/HARs)

Never claim *"compatible with all browsers"*; state *"compatible with the listed environments under documented methods as of `<date>`"*. Re-audit quarterly or on major engine releases.

---

## 11. Quick Checklist

- [ ] Support tiers written and backed by analytics (or explicitly labeled assumptions)
- [ ] Browser/OS versions verified current with check date; matrix pruned and counts logged
- [ ] Breakpoints tested at `±1px` boundaries; real Safari verified if Safari support is claimed
- [ ] `N-1`, `N-2`, rollback, and mid-migration crash scenarios executed with anonymized realistic data
- [ ] Slow 3G/4G, offline, mid-write disconnect idempotency, and online-offline transitions tested
- [ ] Result matrix records exact execution method per cell and explicitly states untested residual risks
