# Agent Principles (Research-Backed)

> Read this file before authoring or modifying any skill, rule, or reference.

## 1. Rules & Context Files
- Keep always-loaded rules strictly to non-obvious local commands, hard constraints, and conventions absent from the codebase; omit repo overviews and generic best practices (Evaluating AGENTS.md, arXiv:2602.11988, §4.2, §4.3, §6).
- Cap simultaneous active instructions well below 100-150 and place highest-priority guardrails first to counter omission-dominated decay and mid-range primacy bias (How Many Instructions, arXiv:2507.11538, §4.4, §4.6).
- Never ship LLM auto-generated context files or self-generated skills without human curation and held-out validation (SkillsBench, arXiv:2602.12670, §5.1.1; Evaluating AGENTS.md, arXiv:2602.11988, §4.2; Comprehensive Survey, arXiv:2605.07358, §VI-A).
- Add a new rule only after an observed failure, and omit fast-rotting metadata (dates, versions, prices) from evergreen rules and skills (Evaluating AGENTS.md, arXiv:2602.11988; authoring hygiene).

## 2. Skill Design, Scaling & Lifecycle
- Prefer focused, procedural skills (1-3 modules) over exhaustive documentation; comprehensive prose yields near-zero lift (+0.7 pp vs +19.0-21.5 pp) (SkillsBench, arXiv:2602.12670, §5.1.3).
- Declare explicit state/applicability preconditions and lightweight fallbacks so heavy pipelines never displace simpler strategies (SkillsBench, arXiv:2602.12670, §5.1.3; Comprehensive Survey, arXiv:2605.07358, §V-C2).
- Keep flat active skill libraries small (target <= 20-30 Turn-0 entries), avoid semantically overlapping descriptions (7-63% accuracy drop), and use 2-stage routing at scale (Single-Agent vs MAS, arXiv:2601.04748, §5.2-5.5).
- Minimize hybrid text+script binding sprawl and actively prune or retire unused skills; adding skills is easy while stale skills silently rot (Comprehensive Survey, arXiv:2605.07358, §III-A3, §VII-C).
- Keep references strictly 1-hop from SKILL.md with explicit when-to-read triggers (never bare file lists or ref-to-ref router chains), load at most 1-3 focused modules per task, and add a Table of Contents to any reference over 100 lines (SkillsBench, arXiv:2602.12670; progressive disclosure).
- Use forward slashes (/) for Markdown links and relative skill paths, while keeping native Windows PowerShell syntax in host CLI commands.

## 3. Adaptive Reasoning & Execution
- Favor fast environmental feedback via native tool calls over prolonged internal simulation; overthinking strongly predicts task failure (Danger of Overthinking, arXiv:2502.08235, §5.2, §6.1).
- Scale reasoning and tool effort to task complexity: stop redundant deliberation on simple tasks (over-reasoning) and forbid premature stopping before evidence/verification on complex tasks (under-reasoning) (Don't Overthink Don't Underthink, arXiv:2608.26442, §3.2, §5, §7).
- Avoid multi-phase pre-coding planning rituals on small, well-scoped tasks to prevent analysis paralysis (Danger of Overthinking, arXiv:2502.08235, §3.2).

## 4. Anti-Hallucination & Skill Security
- Ground every state claim, tool argument, and completion check in external tool observation and post-hoc verification to stop multi-step hallucinatory accumulation (Agent Hallucinations, arXiv:2509.18970, §III, §IV-A, §V).
- Treat third-party and script-bundled skills as untrusted code; enforce static, semantic, behavioral, and permission checks plus negative tests for stale or conflicting rules (Agent Skills Survey, arXiv:2602.12430, §6.2-6.4, §7).

## 5. Evidence Before Claims
- Never claim a rule or skill edit improved performance without paired A/B evidence on pass rate, step count, token cost, unverified claims, and actual skill reuse/routing (SkillsBench, arXiv:2602.12670, §3; Evaluating AGENTS.md, arXiv:2602.11988, §4.1-4.2; Comprehensive Survey, arXiv:2605.07358, §VII-C).
