---
name: terminal
description: "[Native Windows PowerShell Engineering] Object pipeline scripting, safe parameter escaping, path normalization, and non-blocking background jobs on Windows. DO NOT USE for cross-platform Bash scripting."
---

# Native Windows PowerShell Engineering

## Non-Negotiable Rules
- **No-BOM UTF-8**: Write JSON/config files with `[System.Text.UTF8Encoding]::new(False)` (PS 5.1 `-Encoding UTF8` adds BOM).
- **Argument Isolation**: Pass arguments via arrays/splatting; quote paths safely.
- **Search**: Prefer `rg` over recursive `Get-ChildItem` on large repos; see `references/playbook.md` for all patterns.

## References (1-Hop)
`references/playbook.md`
