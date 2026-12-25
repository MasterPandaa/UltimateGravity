# Craft floor

Load this after the direction is settled, and build without announcing the checklist. A pinned brief or the committed visual world overrides anything here except a line marked as a ban; your own habit does not. When the design hook is active it already enforces the mechanical checks below as you edit: act on its findings instead of re-auditing each rule.

## Verify

Each of these is a check on the built result, not an intention. Run them together in each batched look at the render (on the web, one `C:\Users\Luthfi\.gemini\config\skills\antislop-ui\scripts\impeccable.cmd shot <page or url>`), not as separate screenshot trips; the checks share one render. Capture **both the opening viewport AND scrolled below-the-fold desktop sections + `390x844` mobile** (from `google-gemini/demolab`), and replay transitions at **10% animation speed** in the browser Animations panel when auditing motion (`make-interfaces-feel-better`).

- **Contrast:** body and placeholder text ≥4.5:1, large text ≥3:1. On colored surfaces tint secondary text from that hue or the foreground; never gray. On dark mode surfaces, ensure secondary typography maintains ≥4.5:1 contrast against the background (e.g., `#A1A1AA` on `#09090B`, never unreadable dark gray `#52525B` on `#000000`).
- **Depth:** shadows carry an offset and a soft blur. A zero-offset colored halo is decoration.
- **Spacing:** enforce base-4/base-8 rhythm (4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px). Tight groups, generous separation, more space above a heading than below it. Ban arbitrary off-grid paddings/margins (`px-[13px]`, `gap-[15px]`) unless mathematically derived from concentric nested corner radii. Read the computed values.
- **Type:** body measure 65–75ch, display max 6rem, tracking floor -0.04em, balanced headings, obvious scale and weight steps. Run the real copy at every breakpoint and fix what overflows.
- **Motion:** one authored moment, not scattered effects and not one identical entrance on every section. Exponential ease-out from an already-visible default. Reach past transform and opacity: blur, backdrop-filter, clip-path, mask, and shadow belong to the palette when they stay smooth.
- **States:** hover, disabled, loading, error, empty. Plus real content, working controls, responsive composition, keyboard focus. For complex stateful components, test all reachable branches (data, account/role, feature flags) on an isolated throwaway `/states/<component>` workbench with a state switcher, then delete the scratch route before handoff (`jakubkrehel/skills`).
- **Browser surfaces:** the parts you did not draw still carry the design. Text selection, the caret, custom scrollbars, focus rings, underline offset, and the numerals in tabular data all ship with browser defaults that belong to no design system. Theme them from the palette. Ensure accessible keyboard navigation with Geist-grade focus rings: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`. This is the cheapest signal that a page was built rather than assembled, and the one models skip most reliably.
- **Copy:** the product's own language. Controls name their action; errors name the problem and the recovery.
- **Coverage:** every brief requirement present and findable within seconds.

## Refuse

These are the category's defaults, not bans: the brief's own words can earn any of them. Reaching for one when the axis is free means you were not deciding; recognizing that means rewriting the element, not softening it.

Page scaffolds:

- Same-size cards of icon plus heading plus text as the page structure. Cards are the lazy container; nested cards are always wrong.
- The hero-metric template: big number, small label, supporting stats, accent.
- A kicker or eyebrow above a heading. This one is a ban, not a default: no brief earns it back. The heading carries its own weight; delete the label and let the heading speak.
- Section numbers (01 / 02 / 03) unless the sequence itself carries information the reader needs.
- A modal for a task that needs neither interruption nor protected focus.

Surface habits:

- Gradient text. Emphasis comes from weight or size.
- Glass and blur as decoration rather than as a specific effect.
- A bar down one side of a rounded box (a one-sided border, inset shadow or pseudo-element), any colour or state. Use a full border, a tint, or a leading icon or label.
- Hard offset shadows (`box-shadow: 4px 4px 0`) outside a world that is actually neobrutalist. The zero-blur block shadow is a costume, not a depth system; a world that did not choose it never earns it as a default.
- Sparklines, progress rings, and soft-shadowed rounded rectangles standing in for content.
- Monospace as a costume for "technical" rather than for code, data, or measurement.
- A system display face (Impact, Arial Black, the platform sans) as the display voice of an own-world page. Source and self-host a face whose character matches the approved lettering (Google: `C:\Users\Luthfi\.gemini\config\skills\antislop-ui\scripts\impeccable.cmd font-fetch <Family>`); the closest installed font is a failure, not a fallback.
- Unicode glyphs or emoji standing in for an icon system. Icons are drawn, from a real library or authored SVG, in one consistent stroke and weight.
- Geometric masks standing in for organic contours. A circle, polygon, or radial-gradient cutout approximating a photographic subject's edge is the cheap version of the effect and reads worse than omitting it. Derive an alpha matte from the actual image, or produce a cut-out asset.
- Light or dark picked by category. Pick it from the use scene: who, where, under what ambient light.
- Default beige/terracotta or dark-slate + neon-purple palette reflexes when the brief did not request them; draw color directly from the subject's real environment (`google-gemini/demolab`).
- Using borders for soft elevation when layered transparent `box-shadow` suffices — reserve crisp borders for structure, dividers, focus, and selection states (`make-interfaces-feel-better`).
- Inventing unverified business/policy rules (cancellation fees, refund windows, SLA guarantees, ratings, or fictional staff names/ETAs) inside UI prototypes without PRD or user confirmation — when prototyping from a minimal brief, apply **Explicit Assumption Labelling** (e.g., *"Sample price — pricing not decided"* / *"Estimate"*) and derive icons, illustrations, and motion cues from one cohesive **Product-World Metaphor** (`ryuxdsgn/design-intelligence`).
- Fabricating uncaptured sections when rebuilding from a partial screenshot: build strictly what is visible and explicitly state the uncaptured scope (`antislop-pixel`).

The floor holds the mechanics; it never picks the direction. With every check green, spend the page on the committed world, and when torn between refined and committed, commit.

## Direction Gate, Liveliness Dials & Delivery Gate

- **Filter vs. Direction Gate**: Anti-slop filters generic defaults and never invents brand direction. Require `DESIGN.md` (or explicit brief direction) for shippable UI. If no direction exists and the user cannot supply it, label the output *"draft without direction"* with conservative dials (`ENERGY 1 / RHYTHM 1 / MOTION 1`).
- **One-Sentence Product Grounding & Brand Preservation** (*from `ethanplusai/designtaste`*): Before choosing visual styles, finish the grounding sentence *"Someone brings ___, does ___, and can now see or do ___"* and carry one concrete product example through the primary visual. If the project already has a design system or brand colors, preserve them rather than substituting external references; generate parallel competing redesign previews only on explicit user request.
- **Three Liveliness Dials & Design Read**: Before building, declare one line: `Reading this as: <page kind> for <audience>, dial <ENERGY/RHYTHM/MOTION>` where each dial is `1` (Calm: Linear/GOV.UK), `2` (Balanced: Stripe/Vercel), or `3` (Bold: editorial/agency). Realize the dials with five levers: *One focal point per screen*, *Hierarchical contrast*, *Structural whitespace*, *One deliberate accent*, and *One repeated identity motif*.
- **Scoped Delivery PASS/FAIL Gate**: Before handoff, verify every rule the task touches with concrete tool evidence (never ship with a failing item):
  - **Hard Gate**: Zero placebo controls, zero dead links, zero fabricated stats/testimonials, WCAG AA contrast (`>= 4.5:1` body / `>= 3:1` large), keyboard navigation + visible focus, light/dark parity when toggled, explicit media dimensions (`fetchpriority="high"` on hero), and all reachable UI states (loading, empty, error, success).
  - **Purpose-Gate**: Any gradient, glassmorphism (`> 1-2` elements), glow, capsule badge, background grid, or decorative arrow on buttons requires an explicit one-line purpose tied to hierarchy or identity.

## Charts, KPIs & Dashboard Interaction Hygiene
- **Charts & KPIs (`felipebasurto/unslop-ui`)**: Never name the chart type in the title (*"Weekly active users"*, not *"Line chart of weekly active users"*); ban reading instructions (*"Hover for details"*), duplicated values (point labels + axes + gridlines), heavy box frames/dark gridlines/3D shadows, and misleading curve smoothing (use straight segments with visible markers on isolated points); label series directly on lines instead of separate legend boxes, and avoid identical-weight KPI card rows without hierarchy.
- **Dashboard Behavior**: Ban `transition-all`, `hover:scale-*` on cards, and count-up load animations; use one layout-matched skeleton (zero chained skeletons or empty-state flashes); make full list rows clickable and paginate/collapse past ~10 items (*"Show more"*); ban nested modals and persist tab/filter state in the URL.
