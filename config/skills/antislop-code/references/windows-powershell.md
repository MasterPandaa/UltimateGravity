# Windows PowerShell & Native Terminal Patterns

Engineering reference for Windows PowerShell 5.1 / native CLI scripting, preventing quoting errors, pipeline serialization failures, UTF-8 BOM corruption, and cross-platform ZIP path bugs.

## Table of Contents
- [1. Non-Negotiable Windows Core Rules](#1-non-negotiable-windows-core-rules)
- [2. Operating Modes](#2-operating-modes)
- [3. Robust Argument Array Invocation](#3-robust-argument-array-invocation)
- [4. Background Task Execution Pattern](#4-background-task-execution-pattern)
- [5. Safe UTF-8 (No-BOM) File I/O](#5-safe-utf-8-no-bom-file-io)
- [6. Cross-Platform ZIP Archiving](#6-cross-platform-zip-archiving)
- [7. Fast Code Search with Ripgrep (`rg`)](#7-fast-code-search-with-ripgrep-rg)

---

## 1. Non-Negotiable Windows Core Rules

### Literal Strings & Escaping
- **Never Mix Bash Escaping in PowerShell**: PowerShell escapes with backtick (`` ` ``), not backslash (`\`).
  ```powershell
  # CORRECT:
  Write-Host "Value: `$variable"
  # INCORRECT (Bash style):
  Write-Host "Value: \$variable"
  ```
- **Windows PowerShell 5.1 Chaining**: Do not use `&&` or `||`; use `;` and inspect `$LASTEXITCODE` or `$?`.
- **Forward Slash Normalization**: Prefer forward slashes `/` in cross-platform source code, Markdown links, and Node/Python paths; wrap drive paths in double quotes when invoking native Windows binaries.

### Standard Streams & Exit Codes
- **Text vs Object Streams**: Pipe .NET objects through `Select-Object -ExpandProperty` or `Out-String` when feeding external CLIs.
- **Explicit Exit Code Checks**:
  ```powershell
  & git status
  if ($LASTEXITCODE -ne 0) { throw "Git command failed with exit code $LASTEXITCODE" }
  ```

---

## 2. Operating Modes

| Mode | Domain | Primary PowerShell Idioms |
| :--- | :--- | :--- |
| **Non-Blocking Jobs** | Async task management | `Start-Job`, `Wait-Job`, `Receive-Job`, `Remove-Job` |
| **Filesystem Navigation** | Safe I/O & traversal | `Test-Path`, `Join-Path`, `Get-ChildItem -Filter`, `Resolve-Path` |
| **External Binaries** | Argument-safe invocation | `& $exe @arguments`, `Start-Process -NoNewWindow` |
| **Process Control** | Telemetry & cleanup | `Get-Process`, `Stop-Process -Force`, `Measure-Command` |

---

## 3. Robust Argument Array Invocation
Never concatenate command strings manually; pass argument arrays via `&`:
```powershell
$gitArgs = @("commit", "-m", "fix: resolve race condition in auth handler")
& git @gitArgs
if ($LASTEXITCODE -ne 0) { Write-Error "Git commit failed." }
```

---

## 4. Background Task Execution Pattern
```powershell
$job = Start-Job -ScriptBlock {
    param($workingDir, $logFile)
    Set-Location $workingDir
    npm test *>&1 | Out-File -FilePath $logFile -Encoding utf8
} -ArgumentList (Get-Location).Path, "task.log"

Wait-Job -Id $job.Id -Timeout 60
$output = Receive-Job -Id $job.Id
Remove-Job -Id $job.Id
```

---

## 5. Safe UTF-8 (No-BOM) File I/O
> [!WARNING]
> In Windows PowerShell 5.1, `Set-Content -Encoding utf8` and `Out-File -Encoding utf8` prepend a 3-byte UTF-8 BOM (`EF BB BF`) that breaks strict JSON/YAML frontmatter parsers. Always write UTF-8 without BOM for configs, JSON, YAML, and source files:

```powershell
# Read UTF-8 explicitly (PS 5.1 defaults to Windows-1252 if omitted):
$content = Get-Content -Path "config.json" -Raw -Encoding utf8

# Write UTF-8 WITHOUT BOM:
$noBomUtf8 = [System.Text.UTF8Encoding]::new($false)
[System.IO.File]::WriteAllText($filePath, $content, $noBomUtf8)
```
- **Anti-Mojibake Guard**: Never reinterpret UTF-8 bytes as Windows-1252/Latin-1 (`â€”`, `â€™`, `â‰¥`); inspect and re-read files after encoding repairs.

---

## 6. Cross-Platform ZIP Archiving
> [!WARNING]
> PowerShell 5.1 `Compress-Archive` writes Windows backslash separators (`\`) into ZIP entries, breaking cross-platform loaders. Use .NET `ZipFile` or Python `zipfile` with normalized `/` entry names:

```powershell
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($sourceDir, $zipPath)
```

---

## 7. Fast Code Search with Ripgrep (`rg`)
Use global `rg.exe` (`C:/Users/Luthfi/.gemini/antigravity/bin`) for sub-second regex searches across codebases (auto-ignores `.git` and `node_modules`):
```powershell
rg -i "search_pattern" ./src
rg "useState" -g "*.tsx" -g "*.ts" ./src
rg -l "target_export" ./src
```
