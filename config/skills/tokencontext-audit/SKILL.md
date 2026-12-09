---
name: tokencontext-audit
description: "[Token Diet, Compaction & Telemetry] Audits Turn-0 token bloat, compacts context, tracks skill usage telemetry, and prunes stale memory. Triggers on: reduce tokens, context compaction, skill usage, prune memory."
---

# TOKENCONTEXT-AUDIT — Startup Token & Context Pruning Procedure

> Invariant: Keep startup context lean (< 2,500 tokens). Every byte in root rules and skill descriptions is paid on every turn.

## 1. Quick Start & Diagnostic Commands
```powershell
# 1. Audit startup token overhead (GEMINI.md, rules, skill catalog)
node C:\Users\Luthfi\.gemini\scripts\token-optimizer.js measure

# 2. Lint instructions for monolithic bloat, large code fences, and oversized descriptions
node C:\Users\Luthfi\.gemini\scripts\token-optimizer.js audit

# 3. Simulate progressive disclosure savings on a target rule file
node C:\Users\Luthfi\.gemini\scripts\token-optimizer.js simulate <path-to-file>

# 4. Scaffold an ultra-lean on-demand skill (< 60 lines)
node C:\Users\Luthfi\.gemini\scripts\token-optimizer.js scaffold <skill-name>

# 5. Extract structural AST skeleton from files > 300 lines (Zed-inspired)
node C:\Users\Luthfi\.gemini\scripts\ast-outline.js <path-to-file>

# 6. Compact voluminous logs (>8KB) to Head 4KB + Tail 1KB (DSH-inspired)
node C:\Users\Luthfi\.gemini\scripts\compact-log.js <log-path> [--inplace]
```

## 2. Progressive Disclosure Rules
1. **Root Rules (`GEMINI.md`)**: Must contain ONLY behavioral invariants and semantic pointers (Target: $\le 150-200$ lines).
2. **Skill Frontmatter**: Description length MUST NOT exceed 400 characters to prevent system prompt saturation.
3. **Tooling Name**: Use `tokencontext-audit` scripts (`token-optimizer.js`, `ast-outline.js`, `compact-log.js`)—never invent unverified helper paths.
4. **Verification**: Always run `measure` and `audit` before committing instruction changes.
5. **Triggering vs. Progressive Disclosure** (from `samber/cc-skills`): Skill triggering depends strictly on YAML `description`, whereas `references/` and `scripts/` protect context only after activation — never split `SKILL.md` to fix under-triggering.

## 3. Hierarchical Context Management & Structural Indexing
1. **Session Pruning & Loop Sentinel**: Consult [`references/session-pruning-and-sentinel.md`](references/session-pruning-and-sentinel.md) for 3-tier LSM context bounds (50K–150K), Head 4KB + Tail 1KB log compaction, and the 3/5/8 repeat-tool sentinel.
2. **Zed AST Outline Slicing**: For large source files (> 300 lines), consult [`references/zed-ast-outline-pruning.md`](references/zed-ast-outline-pruning.md) to extract AST skeletons prior to surgical edits, cutting discovery token tax by $\ge 88\%$.
3. **Context-Mode Virtualization**: For voluminous raw tool outputs (> 5KB / DOM trees / server logs), consult [`references/context-mode-virtualization.md`](references/context-mode-virtualization.md) to index payloads via local SQLite FTS5 + BM25 search, slashing token bloat by up to 98%.
4. **Compaction, Telemetry & Memory Trimming**: Follow [`references/4-step-context-compaction.md`](references/4-step-context-compaction.md) and [`references/telemetry-and-memory.md`](references/telemetry-and-memory.md) for session pruning and telemetry hygiene.
