# Session Context Pruning, Loop Sentinel, Telemetry & Memory Diet

## Session Context Pruning, Log Compaction & Loop Sentinel

### 1. 3-Tier LSM Context Bounds (50K–150K Tokens)
- **Tier 0 (Active Working Set, 20K–50K)**: Keep the latest 5–10 turns, active diffs, and fresh tool outputs completely uncompressed.
- **Tier 1 (Milestone Digests, >= 120K trigger)**: Compress completed phases into structured digests retaining modified paths, exported symbols, invariants, and exit codes—never raw stdout dumps.
- **Tier 2 (Semantic Anchors, 2K–5K head)**: Keep architectural constraints static at the top of context for KV prefix-cache reuse.
- **Lossless Recovery**: Full verbatim history persists in `<appDataDir>\brain\<conversation-id>\.system_generated\logs\transcript.jsonl` (`transcript_full.jsonl`); restore specific lines on demand via `rg` or `read_file` offsets.

### 2. Large Log Compaction (`compact-log.js`)
For tool/build/test logs exceeding `8 KB`, truncate before reading into context:
```powershell
node C:\Users\Luthfi\.gemini\scripts\compact-log.js "<path-to-log>" [--inplace]
```
Retains Head `4 KB` (command + config) + Tail `1 KB` (final errors + exit code).

### 3. Repeat-Tool Loop Sentinel (`3 / 5 / 8` Rule)
- **3 identical tool calls**: Pause and re-check parameters/preconditions.
- **5 repeated calls without progress**: Switch strategy or isolate root cause via `/antislop-code or /mode-security`.
- **8 calls in a loop**: Abort retry loop immediately and report the exact blocker to the user.

---

## Telemetry Ledger & Ghost-Key Hygiene (`skill-telemetry.js`)

### 1. Skill Usage Telemetry & Ghost-Key Pruning
Track which Turn-0 skills are actually invoked so dormant skills can be archived (`<= 25` active target) and remove ghost keys from uninstalled plugins/skills:
```powershell
node C:\Users\Luthfi\.gemini\scripts\skill-telemetry.js list
node C:\Users\Luthfi\.gemini\scripts\skill-telemetry.js heatmap
node C:\Users\Luthfi\.gemini\scripts\skill-telemetry.js prune-candidates 30
node C:\Users\Luthfi\.gemini\scripts\skill-telemetry.js prune-ghosts --dry-run
node C:\Users\Luthfi\.gemini\scripts\skill-telemetry.js prune-ghosts
```
- **Active**: `>= 5` reads; **Occasional**: `1–4` reads; **Dormant**: `0` reads or absent from live skill roots (`config/skills`, `builtin/skills`, `config/plugins`). Keep `config/skill-usage.json` synchronized so `arch-005` reports zero ghost keys.

### 3. Source-Cited Memory Provenance
> **Pattern Origin**: Absorbed from `mirabase/mirabase` (Apache-2.0).

Attach concrete source provenance (repo/file path, version or commit, and decision context) to every persistent memory entry so downstream sessions can verify freshness and invalidate stale memories immediately when the underlying file changes.

---

## file-rewind

Continuous shadow-copy file history and zero-git rollback engine for Antigravity.
Automatically activated via `PreToolUse` hook before any `edit_file` or `write_file` operation.

### CLI Usage

```powershell
## List all modified files and version counts in the current session
file-rewind list

## View detailed version timeline of a specific file
file-rewind history "src/components/App.tsx"

## Compare a historical snapshot with the current file
file-rewind diff "src/components/App.tsx" 1

## Restore file to a previous version (creates a pre-restore backup first)
file-rewind restore "src/components/App.tsx" 1

## Undo the very last file modification in the session
file-rewind undo-last
```

### Storage Location

Snapshots and manifests are stored per-conversation in:
`C:\Users\Luthfi\.gemini\antigravity\file-history\<conversationId>\`
- `manifest.json`: Tracks file versions, timestamps, hashes, and tool actions.
- `snapshots/`: Contains immutable `.bak` file snapshots.

### Key Safety Guarantees

1. **Zero-Git Dependency**: Works immediately on unstaged files, gitignored files, or non-git folders.
2. **Reversible Rollbacks**: Restoring an old version automatically captures the *current* state as a new version before overwriting, allowing rollbacks to be undone.
3. **v0 New File Tracking**: Files created fresh during a session have a recorded `v0` state; restoring to `v0` cleanly removes the newly created file.
