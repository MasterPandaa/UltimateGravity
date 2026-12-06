# Frontend: Engineering Standards & Practical Guidelines

## Table of Contents
1. Component Structure & Architecture
2. State & Data Fetching
3. Mandatory 4 UI States
4. UX & Feedback
5. Accessibility (a11y)
6. Responsive Layouts & Theming
7. Performance & Optimization (Core Web Vitals)
8. Design Tokens
9. Consistency Patterns
10. Visual Craft, Brand & Motion SSoT Delegation
11. Modern Web Interface Guidelines (SSR Hydration, Focus & Forms)
12. Technical SEO & Structured Data Invariants

---

## 1. Component Structure & Architecture
- One component, one responsibility. If a component name requires "And", break it apart.
- Separate **presentation** (receiving props, rendering DOM) from **orchestration** (fetching data, wiring callbacks).
- Props: explicit, strongly typed, with sensible defaults. Avoid passing large nested objects when only two fields are consumed.
- Composition (children/slots) is strictly superior to stacked boolean flags (`isPrimary`, `isLarge`, `isGhost`); declare discrete `variant` and `size` unions.
- Feature-folder topology: `features/orders/{components,hooks,api,types}`; generic UI primitives reside in `ui/`.
- File and component naming follow project conventions (`PascalCase` for components, `camelCase` for hooks prefixed with `use`).

## 2. State & Data Fetching
- Co-locate state **as close as possible** to its consumers; lift state only when shared between siblings.
- Server data is not ordinary local state: utilize caching and invalidation layers (TanStack Query, SWR, or framework native). Never copy server state into local state without justification.
- Derived state is **computed**, not stored (prevent out-of-sync state synchronization traps).
- Forms: single source of truth per field, validation on blur and submit, field-level error messages, and disabled duplicate submission handling.
- URL as state: filters, active tabs, pagination, and shareable parameters belong in query strings.

## 3. Mandatory 4 UI States
Every data view must explicitly handle 4 states:
- **Loading:** skeletons mirroring final layout geometry (zero layout shifts); avoid full-page spinners for lists.
- **Empty:** explain why the view is empty and offer a concrete next action (CTA).
- **Error (3-Pillar Formula):** Avoid raw technical codes (e.g. Error 403). Deliver three structured elements:
  1. *What happened*: human-friendly status ("Access Denied").
  2. *Why*: contextual reason ("This document was set to private by its owner").
  3. *What to do next*: direct action button (*Direct CTA Button*) that resolves the condition ("Request Access", "Update Payment Method", "Trim File Size"), not merely a generic retry button.
- **Success:** polished state, handling edge-case data volumes (empty, sparse, dense, long alphanumeric strings).
*Additions*: Partial failures, offline states, and optimistic updates with deterministic rollbacks.

## 4. UX & Feedback
- Continuous feedback for user actions: buttons display loading indicators, success confirmed via toast/inline notices, failures explained with remediation paths.
- Destructive actions require explicit confirmation or undo; button labels use action verbs ("Delete Order", not "OK").
- One primary action per screen; secondary actions de-emphasized visually.
- Prevent layout shifts during asset loads (reserve dimensional space for images, skeletons, and embeds).
- Concise copy tailored to audience, with localized number and date formats.

## 5. Accessibility (a11y)
- Semantic HTML (`button`, `a`, `nav`, `main`, `label`, `ul`) prioritized over `div` with `onClick`.
- Every input linked to a `<label>`; icon-only buttons include `aria-label`; meaningful images declare `alt`, decorative images declare `alt=""`.
- Visible focus rings maintained (`:focus-visible`); logical tab sequence; modal dialogs trap focus and close on `Escape`.
- Contrast ratio >= 4.5:1 for body copy; information conveyed through multiple channels, never color alone.
- Tap targets >= 44x44px.
- Dynamic DOM mutations announced to screen readers via `aria-live`.
- Honor `prefers-reduced-motion` and `prefers-color-scheme`.

## 6. Responsive Layouts & Theming
- Mobile-first methodology; flex/grid and relative units.
- Tables and code blocks scroll inside their own containers, never breaking document width.
- Avoid rigid pixel widths and heights for content surfaces.
- Theming managed through CSS custom properties, avoiding duplicate style trees.

## 7. Performance & Optimization (Core Web Vitals Remediation Protocol)
- Measure before optimizing. Baseline optimizations: route-based code splitting, responsive lazy-loaded images, virtualized long lists.
- Avoid expensive re-renders: stable keys for lists, `memo`/`useMemo` applied only upon measured profiling need.
- Animate only GPU-composited properties (`transform` and `opacity`).
- Debounce search inputs; abort stale HTTP requests via `AbortController`.

### The 3 Core Web Vitals Invariants (Absorbed from `marthesselink/pagespeed-optimizer`)
When optimizing production web performance, execute a measured, regression-safe loop targeting real user vitals:

1. **LCP (Largest Contentful Paint $\le 2.5$s)**:
   - *Hero Media Priority*: The above-the-fold hero image or video poster must specify `fetchpriority="high"` and be preloaded in `<head>`: `<link rel="preload" as="image" href="..." fetchpriority="high">`.
   - *Ban Lazy Loading on Hero*: Never attach `loading="lazy"` to LCP candidate images; lazy-loading delays hero fetch until JS parses the layout.
   - *Web Font FOIT Prevention*: Enforce `font-display: swap` in `@font-face` and preload primary critical web fonts (`<link rel="preload" as="font" type="font/woff2" crossorigin>`).
2. **INP (Interaction to Next Paint $\le 200$ms)**:
   - *Yielding the Main Thread*: Break synchronous tasks exceeding $> 50$ms (*Long Tasks*) using `await scheduler.yield()` or `requestIdleCallback()` to allow user input dispatches to paint without frame drops.
   - *Debounce & Request Abort*: Debounce high-frequency inputs (typing, sliders, filtering) and connect an `AbortController` to cancel in-flight HTTP requests immediately when subsequent inputs trigger.
   - *Zero Layout Thrashing*: Batch DOM reads (`getBoundingClientRect()`, `offsetHeight`) prior to DOM mutations; never interleave reads and writes within loop iterations.
3. **CLS (Cumulative Layout Shift $\le 0.1$)**:
   - *Explicit Dimensional Reservation*: Always specify explicit `width` and `height` attributes or CSS `aspect-ratio` on images, videos, iframes, embeds, and dynamic widgets.
   - *Layout-Mirroring Skeletons*: Loading skeleton components must mirror the exact dimensions, padding, and geometric aspect ratio of the loaded content (zero layout jump when resolved).
   - *Below-the-Fold Containment*: Apply `content-visibility: auto` paired with `contain-intrinsic-size` on long content feeds to defer rendering of offscreen DOM trees.

### Anti-Vanity Performance Gate
- **Strictly Prohibited**: Manipulative score-gaming tactics such as wrapping critical application scripts in arbitrary `setTimeout(..., 5000)` delays to fool Lighthouse bot audits while breaking user interactivity.
- Verify optimizations in real browser sessions under CPU and network throttling (3G/4G emulation). Performance gains must represent authentic user experience acceleration.

## 8. Design Tokens
Centralize tokens for: semantic colors (`--color-bg`, `--color-text`, `--color-accent`, `--color-danger`), 8pt spacing scales (4/8/12/16/24/32px...), typography (scales, weights, line heights), radii, shadows, and animation easing. Components consume tokens, never raw hex/pixel literals.

## 9. Consistency Patterns
- One pattern per task (one fetching library, one form handler, one modal architecture).
- Uniform event prop naming: `onChange`, `onSubmit`, `onClose`.
- Centralized mapping of backend API error codes to human-readable UI error microcopy.
- Standardized UI primitives (buttons, inputs, cards) imported from shared library.

---

## 10. Visual Craft, Brand & Motion SSoT Delegation
Do not duplicate visual design, typography, icon, or motion specifications inside fullstack architecture docs. Delegate to the canonical domain SSoTs:
- **Visual Hierarchy, Optical Math (Concentric Radius, `tabular-nums`, 44px Hit Targets), Contrast (`>= 4.5:1`, no `#000000`), 3-Layer Tokens, `DESIGN.md`, & Bento/Showcase Craft**: **`/antislop-ui`** (`antislop-ui/reference/craft-floor.md`, `antislop-ui/reference/optical-interface-craft.md`, `antislop-ui/reference/token-architecture.md`).
- **Logos, Mascots, App Icons & OKLCH Brand Palettes**: **`/brandkit`** (`brandkit/references/logo-svg-craft.md`, `brandkit/references/color-palette-oklch.md`).
- **GSAP Scroll, Compositor-Only GPU Motion (`transform`/`opacity`), Tactile Springs & `prefers-reduced-motion`**: **`/motion-design`** (`motion-design/references/motion-thinking.md`, `motion-design/references/gsap-scroll.md`).

---

## 11. Modern Web Interface Guidelines (Vercel Web Interface Standards)
Adopted from Vercel Labs (*vercel-labs/web-interface-guidelines*) to guarantee accessibility, mobile ergonomics, and Next.js SSR hydration safety:
- **Focus Ring Accessibility (`:focus-visible`)**:
  - **STRICTLY PROHIBITED** to strip focus outlines (`:focus { outline: none; }` or `outline-none`) without providing an explicit replacement focus ring.
  - Apply `focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary` so keyboard navigators have crisp focus indicators, while mouse clicks do not trigger unwanted rings.
- **Next.js SSR Hydration Safety**:
  - Prevent React SSR hydration mismatches:
    - Never nest buttons inside links: avoid `<button>` inside `<Link>` or `<a>` (use component composition via `asChild` or style the anchor as a button).
    - Never nest block elements inside paragraphs: avoid `<div>` or `<p>` nested within `<p>`.
    - For client-dependent values (e.g., local dates, OS detection, or `localStorage`), defer rendering until post-mount using a standard `useEffect` / `isMounted` flag or `suppressHydrationWarning`.
- **Mobile Safe-Area Insets**: Fixed/sticky mobile containers must respect `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` (hit targets & optical sizing are governed by `/antislop-ui`).
- **Form Ergonomics & Virtual Keyboards**:
  - Always declare appropriate `autoComplete` attributes (`autoComplete="email"`, `autoComplete="current-password"`, `autoComplete="one-time-code"`).
  - Use `inputMode="numeric"` for numerical/PIN/OTP fields to trigger numeric keypads automatically on iOS and Android.
  - Use `enterKeyHint="search"`, `"next"`, or `"done"` to customize mobile virtual keyboard action labels.
- **Typographic Glyphs**: Use true apostrophes (`’`), ellipses (`…`), and semantic dashes (numeric `tabular-nums` & type scale live in `/antislop-ui`).

---

## 12. Technical SEO & Structured Data Invariants (Grounded in `Illyism/seo-skills`)

Engineering guidelines for production-grade Technical SEO, rich snippets, and social discovery:

- **Metadata & Canonical URL Hygiene**:
  - Every indexable page must declare a deterministic canonical URL: `<link rel="canonical" href="https://example.com/canonical-path" />`.
  - Maintain Open Graph and Twitter Card tags:
    - `og:title`, `og:description`, `og:url`, `og:type` (`website` or `article`).
    - `og:image` ($1200\times 630\text{px}$, `<200\text{ KB}`, explicit absolute URL).
    - `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:image`.
- **Structured Data (JSON-LD)**:
  - Inject semantic Schema.org structured data via `<script type="application/ld+json">`.
  - Core Schemas:
    - **WebSite / SearchAction**: Enables site search box in SERPs.
    - **Organization / Brand**: Logo, official social links, contact point.
    - **Article / BlogPosting**: Author name, datePublished, dateModified, headline, publisher.
    - **Product / SoftwareApplication**: Rating, pricing, availability.
- **Crawlability & Indexing Signals**:
  - Programmatic `sitemap.xml` with `<lastmod>` timestamps reflecting genuine content modifications.
  - Strict `robots.txt` disallowing sensitive internal routes (`/api/`, `/dashboard/`, `/admin/`) while explicitly allowing assets (`/_next/static/`, `/assets/`).
- **Core Web Vitals & Search UX**:
  - Zero Cumulative Layout Shift (CLS): Explicit `width` and `height` attributes on all images and video embeds.
  - Preload primary LCP assets: `<link rel="preload" as="image" href="..." fetchpriority="high">`.

### Deterministic Technical SEO Audit Checklist (Absorbed from `AgriciDaniel/jev-seo`)
Deterministic, rule-based verification aligned with Google Search Central guidelines (substituting subjective SEO advice with falsifiable code checks):
1. **Heading Tag Hierarchy Invariant**:
   - Exactly one `<h1>` element per page.
   - Strictly sequential heading progression: never skip heading depths (e.g., jumping directly from `<h1>` to `<h3>` without an intervening `<h2>` is prohibited).
2. **Internal Link Hygiene**:
   - Zero internal redirects: all internal `href` attributes must target final canonical URLs directly (avoid pointing to URLs that respond with 301, 302, 307, or 308).
   - Zero internal broken links (404/410/500).
3. **Image Accessibility & Metadata**:
   - Every informational `<img>` element must supply a descriptive, context-grounded `alt` attribute.
   - Purely decorative images must explicitly include empty `alt=""` and `aria-hidden="true"` to prevent assistive technology confusion.
4. **Canonical & Viewport Conformance**:
   - Mobile viewport meta tag must be declared with `width=device-width, initial-scale=1` without disabling user scaling (`user-scalable=no` is prohibited).
   - Self-referencing canonical tag must match the exact served protocol (`https`), subdomain (`www` or non-`www`), and trailing slash convention. Never allow canonical chains or cross-domain canonical loops.
5. **Redesign & URL Migration Gate**:
   - **1-to-1 `301` Redirect Mapping**: Whenever URL structures change during a redesign or migration, map every legacy URL to its content-equivalent destination with an HTTP `301` permanent redirect. Never bulk-redirect old URLs to the homepage (Google treats mass homepage redirects as soft 404s and drops link equity).
   - **Staging `noindex` Removal & Sitemap Resubmission**: Verify that staging `<meta name="robots" content="noindex">` tags and `X-Robots-Tag: noindex` headers are stripped before production release, update all internal links to final URLs, and resubmit the updated `sitemap.xml`.

---
