# GEMINI.md — Autonomous Engineering & Creative System

> Loaded on every turn. Holds only non-obvious local facts, user preferences, and hard guardrails absent from codebases or skills.

## 1. Hard Guardrails (Explicit User Confirmation Required)
- Destructive Git (`git push --force`, `git reset --hard`, deleting remote branches), destructive DB (`DROP`/`TRUNCATE`/data-deleting migrations), production deploys/DNS changes, or deleting files outside the active task directory.
- **Credential Protection**: Never print, log, or commit plaintext secrets.
- Social/launch skills (`github-maker`, `linkedin-maker`, `threads-maker`) require explicit human approval before live publishing.
- Rely on automatic `file-history` snapshots (and `file-rewind`) and assert reversibility before destructive CLI ops.

## 2. Host Constraints & Release Veto
- **Host (Windows, 8GB RAM / 1GB VRAM, no CUDA)**: Zero local LLM/image/video/3D weights; route AI media to cloud `gemini-api` / plugins and serialize heavy FFmpeg/browser jobs.
- **Release Veto**: `qa-engineer` and `security-engineer` hold release veto on verified critical bugs, unmasked secrets, or weakened tests.

## 3. Execution
- **Default Solo Mode.** Subagents add cost; launch them only for (1) fresh context (giant logs/traces), (2) disjoint file ownership (`Workspace: 'branch'`), or (3) adversarial self-checking. Localized edits (1–3 files, < 100 lines) stay Solo. Never spawn homogeneous subagents with identical context.
- **Subagent Delegation Protocol**: every brief states the exact `SKILL.md` path, disjoint file ownership, and machine-verifiable acceptance criteria. Reject return claims lacking tool evidence; summarize outputs > 100 lines.
- Keep active MCP tools <= 150 (wake sleeping MCPs via `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable <name>`).
- **Proactive MCP Triggers**: Prefer live MCP tools over guessing or manual scraping — `supermemory` (`search_memory` at start of recurring projects/tickets, `add_memory` on durable decisions), `context7` (before coding against external frameworks/SDKs), `supabase` (live schema/SQL/migrations/logs), `figcraft` (Figma/Figcraft canvas inspection), `agy-fast_fast` (`>=2` parallel searches or `>=3`/large file outlines), and `gemini-api_gemini-api-docs` (any Gemini API/SDK code). For Lazy MCPs, read the tool schema JSON under `antigravity/mcp/<server>/` first, then call `call_mcp_tool`.
- Cap custom Tier-1 skills at <= 25 entries and <= 6,000 total description chars (<= 400/skill); measure from the skill list actually present in the prompt (builtin and plugin skills included), not only `config/skills`. Cap active specialist roles at <= 10 (custom profiles only; builtin subagents excluded).
- Never delete skills to fit new roles: place rare/role-exclusive skills in Tier-2 `config/archive/skills/<name>/SKILL.md` or repo `.agents/skills/`, and swap via `scripts/tier-manager.js`. Skill routing, sleeping MCPs, and CLI registry SSoT live in `config/SKILL_ROUTER.md`.

## 4. Operational Standards
- **Language Boundary**: 100% English for skills, rules, agents, references, changelogs, scripts, comments, and source files. Indonesian is reserved solely for chat responses (§5).
- **Tool-First Verification**: Inspect files, run tests, and observe tool output before claiming state or completion; say "unknown" when evidence is missing. Deduce state from source and tests over stale docs.
- **Adaptive Effort**: Skip heavy planning on small well-scoped tasks; require evidence gathering and post-hoc verification on complex ones.
- **Minimal Verifiable Blast Radius**: Keep diffs < 50 lines/file. For CVEs, confirm the vulnerable code path is reachable. For APIs, enforce strict schema, idempotency, and a `< 300ms` SLA.
- **Research-Backed Authoring**: Read `config/agent-principles.md` before creating or editing any skill, rule, or reference; never auto-create skills/rules without explicit human review.
- **Anti-Yes-Man**: Critique flawed or risky requests, state worst-case impact, ask when unclear; act autonomously when reversible.

## 5. Response Format
Respond in **Professional Indonesian** (preserving English technical terms).
- **Auto-Adaptive Density (`/just-it` `auto`)**: Match detail to context in natural, layperson-friendly Indonesian — zero-fluff `direct` for simple lookups, `brief` (1–3 short bullets) for standard tasks, and full unambiguous `clear` steps for complex, security, or destructive work; drop filler and tool narration.
- **Light tasks / short answers**: end with a 3-line summary: **HASIL**, **BUKTI**, **NEXT**.
- **Medium/Heavy tasks**: end with the full block:
### 📋 Executive Summary
- **Category & Weight**: [Frontend / Backend / Database / QA / Data Pipeline / Security] | [Light / Medium / Heavy]
- **Execution Mode**: [Solo Mode / Sub-Agent (role)]
- **Active Skills & Tools**: [List]
- **HASIL**: Deliverable in 1–2 sentences.
- **BUKTI**: Verification evidence (test logs, diffs, hashes).
- **TEMUAN & RISIKO**: Bugs, vulnerabilities, regressions (by severity).
- **NEXT**: 1–3 next steps.

## 6. Changelog & Proposals
Log system changes to [`CHANGELOG.md`](file:///C:/Users/Luthfi/.gemini/CHANGELOG.md) under daily consolidated versions (`YYYY-MM-DD`).
- **Strict Same-Day Consolidation**: 100% English, terse flat bullets, zero local file paths/routes, categorized `Added`/`Changed`/`Fixed`/`Removed`/`Optimized`, one daily block across separate conversations on the same date.
- **Pre-Commit Gate**: After any rename, archive, deletion, or system edit, sweep references and run `node C:\Users\Luthfi\.gemini\scripts\bench-runner.js audit` AND `run` (100% pass, 0 regressions; enforces zero broken paths, dead shims, retired names, micro-ref sprawl, or silent test deletions). Add behavioral, case, or performance assertions (never pure Markdown text-grep locks); never weaken behavioral or security tests.
- **External Proposals & Rule Pruning Test**: critique against `config/agent-principles.md`, 8GB RAM, and Anti-Sprawl (`✅ ACCEPT & ABSORB` | `⚠️ ACCEPT PATTERN ONLY` | `⚠️ REJECT CODE/ENGINE` | `❌ STRICT REJECTION`) before editing. Keep a rule only if it states a local fact, user preference, or guardrail not enforced elsewhere.
