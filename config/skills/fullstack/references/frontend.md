# Frontend: Non-Obvious Engineering Standards & Visual Delegation

> Engineering structure, state, CWV, accessibility, and SEO invariants. All visual styling rules live in `/antislop-ui`.

## 1. Architecture, State & Mandatory 4 UI States
- **Presentation vs. Orchestration**: Separate pure UI components (`ui/`) from feature data/state containers (`features/<domain>/{components,hooks,api,types}`); prefer slot composition and discrete `variant`/`size` unions over stacked boolean props.
- **State Discipline**: Compute derived state rather than syncing duplicate state; manage server cache via TanStack Query/SWR; store shareable filters/tabs/pagination in URL search params; disable duplicate form submits.
- **Mandatory 4 UI States** (every interactive data view):
  1. **Loading**: Layout-mirroring skeletons matching final dimensions (zero CLS).
  2. **Empty**: Explain why empty + single concrete next-action CTA.
  3. **Error (3-Pillar Formula)**: Avoid raw status codes (`Error 403`). Provide (a) what happened in plain language, (b) contextual reason, and (c) direct resolution CTA button.
  4. **Success**: Verified across sparse, dense, and long alphanumeric payloads, plus deterministic rollback for optimistic updates.

## 2. Accessibility, SSR Hydration & Mobile Ergonomics (Vercel Standards)
- **Focus Ring Accessibility (`:focus-visible`)**: STRICTLY PROHIBITED to strip focus outlines (`outline-none`) without an explicit replacement ring (`focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary`).
- **Next.js SSR hydration safety**: Never nest `<button>` inside `<Link>`/`<a>`, never nest block elements (`<div>`/`<p>`) inside `<p>`, and defer client-only values (`localStorage`, local dates) post-mount (`useEffect` / `isMounted`).
- **Semantics & Mobile Ergonomics**: Native `<button>`/`<a>`/`<label>` over clickable `<div>`; `aria-live` for dynamic updates; `env(safe-area-inset-*)` on sticky bars; explicit `autoComplete`, `inputMode="numeric"`, and `enterKeyHint` on forms; true typographic glyphs (`’`, `…`).

## 3. Core Web Vitals Invariants & Anti-Vanity Gate
- **LCP (<= 2.5s)**: Above-the-fold hero media must use `fetchpriority="high"` + `<link rel="preload" as="image">`; ban `loading="lazy"` on LCP candidates; enforce `font-display: swap` + preload critical woff2 fonts.
- **INP (<= 200ms)**: Yield long tasks (`> 50ms`) via `scheduler.yield()`; debounce search + abort stale requests with `AbortController`; batch DOM reads before writes.
- **CLS (<= 0.1)**: Explicit `width`/`height` or `aspect-ratio` on all media/embeds; `content-visibility: auto` + `contain-intrinsic-size` on long feeds.
- **Anti-Vanity Gate**: Ban artificial `setTimeout` delays gaming Lighthouse; verify under CPU/3G–4G throttling.

## 4. Technical SEO & URL Migration Gate
- **Metadata & JSON-LD**: Self-referencing canonical `<link rel="canonical">` matching exact protocol/trailing-slash; OG (`og:image` `1200x630` `<200KB`) + Twitter cards; Schema.org JSON-LD; programmatic `sitemap.xml` and strict `robots.txt`.
- **Sequential Headings & Clean Links**: Exactly one `<h1>` per page with no skipped depths; zero internal 301/302/404 links; descriptive `alt` on content images (`alt=""` + `aria-hidden="true"` on decorative).
- **Redesign Migration Gate**: Map every changed URL 1-to-1 via HTTP `301` (never bulk-redirect to homepage) and strip staging `noindex` meta/headers before production.

## 5. Visual Craft, Brand & Motion SSoT Delegation
Do not duplicate visual design, typography, icon, or motion specifications inside fullstack docs. Delegate to canonical SSoTs:
- **Visual Hierarchy, Optical Math (Concentric Radius, `tabular-nums`, 44px Hit Targets), Contrast (`>= 4.5:1`, no `#000000`), 3-Layer Tokens, `DESIGN.md`**: **`/antislop-ui`** (`antislop-ui/reference/craft-floor.md`, `antislop-ui/reference/optical-interface-craft.md`).
- **Logos & OKLCH Brand Palettes**: **`/brandkit`** (`brandkit/references/logo-svg-craft.md`, `brandkit/references/color-palette-oklch.md`).
- **GSAP Scroll, Compositor-Only Motion (`transform`/`opacity`) & `prefers-reduced-motion`**: **`/motion-design`** (`motion-design/references/motion-thinking.md`, `motion-design/references/gsap-scroll.md`).
