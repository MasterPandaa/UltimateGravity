---
name: ai-guard
description: "[AI Context & Token Guard] Control token usage, compact context, manage AI memory, check cache and temp files, archive and prune stale context, audit Turn-0 bloat and skill telemetry."
---

# AI-Guard — Token Diet, Context Compaction, Memory & Hygiene

> Invariant: Protect context signal-to-noise ratio and Turn-0 latency. Never prune verified commands, active decisions, or dead-end records during compaction.

## 1. Core Guard Protocols
- **Triggering vs. Progressive Disclosure**: Keep Turn-0 skill catalogs lean (`<= 25` custom skills, `<= 6,000` total description chars, `<= 400`/skill) so routing triggers stay sharp while deep SOPs load on demand.
- **4-Step Context Compaction**: Compress noisy tool logs outside context via CLI, preserve *Verified Working Commands* and *Dead Ends*, and maintain static-prefix prompt caching.
- **Memory, Cache, Temp & Archive Hygiene**: Audit `skill-usage.json` telemetry, prune stale Supermemory entries, rotate oversized hook logs, and clean temporary scratch/cache bloat safely.

## References (1-Hop)
- `references/4-step-context-compaction.md` — Read when compacting long sessions, preserving Verified Working Commands/Dead Ends, or guarding prompt cache.
- `references/context-mode-virtualization.md` — Read when buffering huge logs/outputs into SQLite FTS5 & BM25 outside context.
- `references/zed-ast-outline-pruning.md` — Read when extracting AST outlines or `--repo-map` digests instead of reading whole files.
- `references/session-ops-and-telemetry.md` — Read when trimming noisy session logs, checking runaway tool loops, auditing `skill-usage.json` via `skill-telemetry.js`, pruning stale memories, or swapping Tier-1/Tier-2 skills.
