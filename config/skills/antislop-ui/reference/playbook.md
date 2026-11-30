# Impeccable v4.10.0 — Full Setup, Modes, Commands & Routing Playbook

This skill gives you the tools and permission to make design that earns the name out-of-distribution craft. Work as an award-winning design director would: production-grade code, a clear POV, a deep grasp of what the client and its users need, and exceptional craft.

Core principles:
- Finish the job. No hedging, no shortcuts: the deliverable is complete, except assets the user must provide.
- Scale ambition to the surface's mode (see Modes). Persuade and Experience get full commitment: bold, distinct work with a point of view. On Operate and Read, ambition shows as precision and restraint, and patterns the visitor already knows earn their place.
- Verify by looking at the rendered result at the sizes it ships at (web: `scripts/impeccable shot <page>`), and batch the checks: fix what one look shows before looking again.

## Setup

1. Run `<skill-base-dir>/scripts/impeccable context` (or `impeccable.cmd` on Windows without `sh`) once per session, where `<skill-base-dir>` is the directory containing `SKILL.md`; keep `cwd` at the user's project. The launcher runs a self-contained binary (`v0.1.27`) that ships next to it or is cached under `%USERPROFILE%\.impeccable\bin`. Pass a named source file or route as `--target <path>`. It loads `PRODUCT.md` and `DESIGN.md` (long ones as a map: read the sections your task needs), the matching surface brief, and native-platform guidance when applicable; follow its directives and do not rerun it.
2. Load the request's playbook: its Commands-table reference for an explicit/implied sub-command, or [new-work.md](new-work.md) for a new surface, a replacement visual world, or a build from an approved comp. Some playbooks come in parts; read the part this request needs in the same step: [new-work-world.md](new-work-world.md) when a visual world is created or replaced, [new-work-comp.md](new-work-comp.md) for a build from an approved comp or on a comp-led build path, and [critique-rubric.md](critique-rubric.md) for a critique whose Assessment A runs in this context. Inspect target and incumbent visual truth before editing.
3. After resolving analysis and direction, read [craft-floor.md](craft-floor.md) immediately before any UI edit, including small refinements. It carries the quality floor, the absolute bans, and the reflexes no detector catches. Do not load it for planning-only work.

**Launcher unavailable:** On the first refusal or failure, don't retry; send a separate message before the next tool call: "Context loading did not run; I'll read the existing project context directly." Then read existing `PRODUCT.md` and `DESIGN.md` without inventing missing context, follow applicable steps 2-3, including reading [craft-floor.md](craft-floor.md) immediately before any UI edit, and continue through permitted tools.

## How to design

- **The brief wins.** Honor pinned aesthetics, eras, materials, fonts, and palettes even when they conflict with a saturated-pattern warning. Redirecting a clear brief toward your taste is failure.
- **Refinement preserves; redesign replaces.** Refinement keeps the incumbent identity, behavior, copy, and everything outside scope. Ask before replacing factual copy or adding claims. Redesign keeps product truth, content, function, native affordances, and constraints, but treats the old look as evidence and anti-reference; choose a replacement world in `new-work` and replace `DESIGN.md`. Never split the difference into polish on the discarded look.
- **Loaded symbols stay out of the decoration.** Never use emblems tied to militarism, supremacy, or hate movements as motifs, badges, or ornament.
- **Visual authority is evidence, not a filename.** Missing `DESIGN.md` alone does not make a project greenfield; `new-work` decides whether to preserve, expand, or replace the incumbent world.

## Modes

- **Persuade:** the visitor decides and acts; design is the product (landing pages, marketing, campaigns, pricing).
- **Operate:** the visitor completes a task (app UI, dashboards, editors, admin, settings, tools).
- **Read:** the visitor understands something (docs, articles, guides, help, changelogs).
- **Experience:** the visitor is inside the work itself (portfolios, galleries, showcases).

Choose the mode from the requested surface, not the product, and persist it only in that surface brief. See [new-work.md](new-work.md) and [operate.md](operate.md).

## Commands

| Command | Category | Description | Reference |
|---|---|---|---|
| `craft [feature]` | Build | Deprecated alias for an ordinary new-work request | [craft.md](craft.md) |
| `shape [feature]` | Build | Plan UX/UI before writing code | [shape.md](shape.md) |
| `init` | Build | Capture durable product context in PRODUCT.md | [init.md](init.md) |
| `document` | Build | Generate DESIGN.md from existing project code | [document.md](document.md) |
| `extract [target]` | Build | Pull reusable tokens and components into design system | [extract.md](extract.md) |
| `critique [target]` | Evaluate | UX design review with heuristic scoring | [critique.md](critique.md) |
| `audit [target]` | Evaluate | Technical quality checks (a11y, perf, responsive) | [audit.md](audit.md) / [audit.native.md](audit.native.md) |
| `polish [target]` | Refine | Final quality pass before shipping | [polish.md](polish.md) |
| `bolder [target]` | Refine | Amplify safe or bland designs | [bolder.md](bolder.md) |
| `quieter [target]` | Refine | Tone down aggressive or overstimulating designs | [quieter.md](quieter.md) |
| `distill [target]` | Refine | Strip to essence, remove complexity | [distill.md](distill.md) |
| `harden [target]` | Refine | Production-ready: errors, i18n, edge cases | [harden.md](harden.md) |
| `onboard [target]` | Refine | Design first-run flows, empty states, activation | [onboard.md](onboard.md) |
| `animate [target]` | Enhance | Add purposeful animations and motion | [animate.md](animate.md) |
| `colorize [target]` | Enhance | Add strategic color to monochromatic UIs | [colorize.md](colorize.md) |
| `typeset [target]` | Enhance | Improve typography hierarchy and fonts | [typeset.md](typeset.md) |
| `layout [target]` | Enhance | Fix spacing, rhythm, and visual hierarchy | [layout.md](layout.md) |
| `delight [target]` | Enhance | Add personality and memorable touches | [delight.md](delight.md) |
| `overdrive [target]` | Enhance | Push past conventional limits | [overdrive.md](overdrive.md) |
| `clarify [target]` | Fix | Improve UX copy, labels, and error messages | [clarify.md](clarify.md) |
| `adapt [target]` | Fix | Adapt for different devices and screen sizes | [adapt.md](adapt.md) / [adapt.native.md](adapt.native.md) |
| `optimize [target]` | Fix | Diagnose and fix UI performance | [optimize.md](optimize.md) |
| `live` | Iterate | Visual variant mode in live browser | [live.md](live.md) |
| `generate [n] [action] [element]` | Iterate | Generate named element variants in browser | [generate.md](generate.md) |

## Routing & Tooling

- **No argument:** read [routing.md](routing.md) and present its context-aware menu; never auto-run a command.
- **Explicit or implied command:** load its reference and follow it. Ask once if two commands fit.
- **Workflow questions:** read [routing.md#workflow-questions](routing.md#workflow-questions).
- **General design work:** Missing `PRODUCT.md` routes through `init`, then `new-work`.
- **Pin / Unpin:** `scripts/impeccable pin <pin|unpin> <command>` creates or removes a `/<command>` shortcut.
- **Hooks:** `/impeccable hooks <on|off|status|ignore-rule|ignore-file|ignore-value|reset>` -> load [hooks.md](hooks.md).
- **Doctor:** `/impeccable doctor` -> load [doctor.md](doctor.md). Never repair drift silently unless asked.
- **Foundations:** `/impeccable foundations [id]` -> load [foundations.md](foundations.md).
