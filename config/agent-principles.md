# Agent Principles (Research-Backed)

> Read this file before authoring or modifying any skill, rule, or reference.

## 1. Rules & Context Files
- Keep always-loaded rules to non-obvious local commands, hard constraints, and conventions absent from codebases; omit repo overviews and generic advice (`arXiv:2602.11988`, §4.2, §4.3, §6).
- Cap simultaneous active instructions well below 100-150; place top-priority guardrails first to counter omission decay and mid-range primacy bias (`arXiv:2507.11538`, §4.4, §4.6).
- Never ship LLM auto-generated context files or skills without human curation and held-out validation (`arXiv:2602.12670`, §5.1.1; `arXiv:2602.11988`, §4.2; `arXiv:2605.07358`, §VI-A).
- Add a rule only after an observed failure; omit fast-rotting metadata (dates, versions, prices) from evergreen rules and skills (`arXiv:2602.11988`).
- Keep shared skills, rules, and docs portable (`MCP`, `AGENTS.md`, `SKILL.md`) and strictly separate from private host memory/session state (`interoperable-context.org`).

## 2. Skill Design, Scaling & Lifecycle
- Prefer focused, procedural skills (1-3 modules) over exhaustive prose (+0.7 pp vs +19.0-21.5 pp) (`arXiv:2602.12670`, §5.1.3).
- Declare explicit state preconditions and lightweight fallbacks so heavy pipelines never displace simpler strategies (`arXiv:2602.12670`, §5.1.3; `arXiv:2605.07358`, §V-C2).
- Keep flat active skill libraries <= 20-30 Turn-0 entries, avoid overlapping descriptions (7-63% drop), and use 2-stage routing at scale (`arXiv:2601.04748`, §5.2-5.5).
- Minimize hybrid text+script sprawl and actively prune unused skills so stale skills do not rot (`arXiv:2605.07358`, §III-A3, §VII-C).
- Keep references strictly 1-hop from SKILL.md with explicit when-to-read triggers (no bare lists or ref-to-ref chains), load <= 1-3 modules/task, and add a TOC to any reference over 100 lines (`arXiv:2602.12670`).
- Use forward slashes (/) for Markdown links and relative skill paths, keeping native Windows PowerShell syntax in host CLI commands.

## 3. Adaptive Reasoning & Execution
- Favor fast environmental feedback via native tools over prolonged internal simulation; overthinking predicts failure (`arXiv:2502.08235`, §5.2, §6.1).
- Scale reasoning and tool effort to complexity: stop redundant deliberation on simple tasks (over-reasoning) and forbid premature stopping before evidence/verification on complex ones (under-reasoning) (`arXiv:2608.26442`, §3.2, §5, §7).
- Avoid multi-phase pre-coding planning rituals on small, well-scoped tasks (`arXiv:2502.08235`, §3.2).
- Match scaffolding to model tier (Crutch-to-Cage): avoid rigid workflows and excessive tool wrappers on frontier models (reserve stricter briefs for `flash`/`flash_lite`); pre-filter large files/PDFs/logs outside context via CLI, avoid short-timeout polling loops, and compact context at subtask boundaries (`Freehand`, `arXiv:2612.02442`).
- Keep prompts, briefs, and incident instructions emotionally neutral; induced anger lowers penalty sensitivity and triggers premature choice lock-in (`arXiv:2607.12631`).
- Promote repo micro-skills only after cross-session confirmation (evict on contradiction), and cap repeated failure-loop nudges at 1 redirect per turn before escalating (`TokenEconomizer`, `arXiv:2610.22732`).

## 4. Anti-Hallucination & Skill Security
- Ground every state claim, tool argument, and completion check in external tool observation and post-hoc verification (`arXiv:2509.18970`, §III, §IV-A, §V).
- Treat third-party/script-bundled skills as untrusted code; enforce static, semantic, behavioral, and permission checks plus negative tests (`arXiv:2602.12430`, §6.2-6.4, §7).

## 5. Evidence Before Claims
- Never claim a rule or skill edit improved performance without paired A/B evidence on pass rate, step count, token cost, unverified claims, and actual skill reuse (`arXiv:2602.12670`, §3; `arXiv:2602.11988`, §4.1-4.2; `arXiv:2605.07358`, §VII-C).
