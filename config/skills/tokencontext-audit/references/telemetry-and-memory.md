# Telemetry Ledger & Memory Diet (`skill-usage` & `memory-trimmer`)

## 1. Skill Usage Telemetry
Track which Turn-0 skills are actually invoked so dormant skills can be archived (`<= 25` active target):
```powershell
node C:\Users\Luthfi\.gemini\scripts\skill-usage.js list
node C:\Users\Luthfi\.gemini\scripts\skill-usage.js heatmap
node C:\Users\Luthfi\.gemini\scripts\skill-usage.js prune-candidates 30
```
- **Active**: `>= 5` reads; **Occasional**: `1–4` reads; **Dormant**: `0` reads or absent from `config/skills/` (archive or prune).

## 2. Memory Store Maintenance (`memory-trimmer.js`)
Audit and prune stale keys or repeated failure records (creates `.bak` before mutating):
```powershell
node C:\Users\Luthfi\.gemini\scripts\memory-trimmer.js audit
node C:\Users\Luthfi\.gemini\scripts\memory-trimmer.js prune
```
Keep `config/skill-usage.json` strictly synchronized with active `config/skills/` directories so `arch-005` reports zero ghost keys.
