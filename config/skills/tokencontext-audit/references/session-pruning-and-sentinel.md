# Session Context Pruning, Log Compaction & Loop Sentinel

## 1. 3-Tier LSM Context Bounds (50K–150K Tokens)
- **Tier 0 (Active Working Set, 20K–50K)**: Keep the latest 5–10 turns, active diffs, and fresh tool outputs completely uncompressed.
- **Tier 1 (Milestone Digests, >= 120K trigger)**: Compress completed phases into structured digests retaining modified paths, exported symbols, invariants, and exit codes—never raw stdout dumps.
- **Tier 2 (Semantic Anchors, 2K–5K head)**: Keep architectural constraints static at the top of context for KV prefix-cache reuse.
- **Lossless Recovery**: Full verbatim history persists in `<appDataDir>\brain\<conversation-id>\.system_generated\logs\transcript.jsonl` (`transcript_full.jsonl`); restore specific lines on demand via `rg` or `read_file` offsets.

## 2. Large Log Compaction (`compact-log.js`)
For tool/build/test logs exceeding `8 KB`, truncate before reading into context:
```powershell
node C:\Users\Luthfi\.gemini\scripts\compact-log.js "<path-to-log>" [--inplace]
```
Retains Head `4 KB` (command + config) + Tail `1 KB` (final errors + exit code).

## 3. Repeat-Tool Loop Sentinel (`3 / 5 / 8` Rule)
- **3 identical tool calls**: Pause and re-check parameters/preconditions.
- **5 repeated calls without progress**: Switch strategy or isolate root cause via `memory-audit`.
- **8 calls in a loop**: Abort retry loop immediately and report the exact blocker to the user.
