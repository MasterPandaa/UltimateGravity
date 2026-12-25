# Design System

Token architecture, component specifications, systematic design, slide generation.

## Table of Contents

- [When to Use](#when-to-use)
- [Token Architecture](#token-architecture)
- [Script Paths](#script-paths)
- [Quick Start](#quick-start)
- [References](#references)
- [Component Spec Pattern](#component-spec-pattern)
- [Scripts](#scripts)
- [Templates](#templates)
- [Integration](#integration)
- [Slide System](#slide-system)
- [Best Practices](#best-practices)

---

## When to Use

- Design token creation
- Component state definitions
- CSS variable systems
- Spacing/typography scales
- Design-to-code handoff
- Tailwind theme configuration
- **Slide/presentation generation**

## Token Architecture

Load: `reference/token-architecture.md`

### Three-Layer Structure

```
Primitive (raw values)
       ↓
Semantic (purpose aliases)
       ↓
Component (component-specific)
```

**Example:**
```css
/* Primitive */
--color-blue-600: #2563EB;

/* Semantic */
--color-primary: var(--color-blue-600);

/* Component */
--button-bg: var(--color-primary);
```

## Script Paths

Script paths in this skill and its `reference/` are relative to `C:\Users\Luthfi\.gemini\config\skills\antislop-ui`, not the project root; keep `cwd` at the project root so scripts read and write project files (`docs/brand-guidelines.md`, `assets/design-tokens.json`, `src/`) relative to it.

## Quick Start

**Generate tokens:**
```bash
node scripts/generate-tokens.cjs --config tokens.json -o tokens.css
```

**Validate usage:**
```bash
node scripts/validate-tokens.cjs --dir src/
```

## References

| Topic | File |
|-------|------|
| Token Architecture | `reference/token-architecture.md` |
| Primitive Tokens | `reference/primitive-tokens.md` |
| Semantic Tokens | `reference/semantic-tokens.md` |
| Component Tokens | `reference/component-tokens.md` |
| Component Specs | `reference/component-specs.md` |
| States & Variants | `reference/states-and-variants.md` |
| Tailwind Integration | `reference/tailwind-integration.md` |
| Workspace DESIGN.md | `reference/design-md-spec.md` |

## Component Spec Pattern

| Property | Default | Hover | Active | Disabled |
|----------|---------|-------|--------|----------|
| Background | primary | primary-dark | primary-darker | muted |
| Text | white | white | white | muted-fg |
| Border | none | none | none | muted-border |
| Shadow | sm | md | none | none |

## Scripts

| Script | Purpose |
|--------|---------|
| `generate-tokens.cjs` | Generate CSS from JSON token config |
| `validate-tokens.cjs` | Check for hardcoded values in code |

## Templates

| Template | Purpose |
|----------|---------|
| `design-tokens-starter.json` | Starter JSON with three-layer structure |

## Integration

**With brand:** Extract primitives from brand colors/typography
**With ui-styling:** Component tokens → Tailwind config

**Skill Dependencies:** brand, ui-styling
**Primary Agents:** ui-ux-designer, frontend-developer

## Token Best Practices

1. Reference CSS variables instead of raw hex literals.
2. Keep semantic tokens decoupled from primitives for theme switching.
3. Document component-token overrides and validate with `scripts/validate-tokens.cjs`.
4. For slide decks and presentations, delegate to `/mode-creative` and `/mode-creative`.
