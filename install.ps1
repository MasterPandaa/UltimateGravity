# ==============================================================================
# UltimateGravity v6.6.2 Modular Installer (Windows PowerShell 5.1 / 7+)
# 6-Role Autonomous Engineering + Creative Studio System for Google Antigravity
#
# Modes:
#   full-overwrite : Full architecture + overwrite conflicts + plugins & MCP setup
#   full-merge     : Full architecture, preserve existing skills/plugins/MCP/rules
#   core-only      : 6 Agent Roles + Harness (scripts/hooks/benchmarks/bin) + Skills
#   skills-only    : Curated Active Skills catalog only (all 22 or comma-separated -Skills)
# ==============================================================================

param(
    [ValidateSet("", "full-overwrite", "full-merge", "core-only", "skills-only")]
    [string]$Mode = "",
    [string]$Skills = "",
    [string]$TargetDir = "",
    [switch]$Yes
)

$ErrorActionPreference = "Stop"

$currentDir = $PSScriptRoot
$targetRoot = if ([string]::IsNullOrWhiteSpace($TargetDir)) { Join-Path $env:USERPROFILE ".gemini" } else { $TargetDir }
$timestamp  = Get-Date -Format "yyyyMMdd-HHmmss"
$utf8NoBom  = New-Object System.Text.UTF8Encoding($false)

function Write-Utf8NoBom([string]$Path, [string]$Text) {
    $parent = Split-Path -Path $Path -Parent
    if ($parent -and -not (Test-Path -LiteralPath $parent)) {
        New-Item -ItemType Directory -Path $parent -Force | Out-Null
    }
    [System.IO.File]::WriteAllText($Path, $Text, $utf8NoBom)
}

function Normalize-Content([string]$RawText, [string]$DestRoot) {
    $escapedDest = $DestRoot.Replace("\", "\\")
    $out = $RawText -replace "C:\\\\Users\\\\[^\\\\]+\\\\\.gemini", $escapedDest
    $out = $out -replace "C:[\\/]Users[\\/][^\\/]+[\\/]\.gemini", $DestRoot
    return $out
}

function Copy-TreeMode([string]$SrcDir, [string]$DstDir, [bool]$OverwriteExisting, [string[]]$OnlyNames = @()) {
    if (-not (Test-Path -LiteralPath $SrcDir)) { return @{ copied = 0; skipped = 0 } }
    if (-not (Test-Path -LiteralPath $DstDir)) { New-Item -ItemType Directory -Path $DstDir -Force | Out-Null }
    $copied = 0; $skipped = 0
    $entries = Get-ChildItem -LiteralPath $SrcDir -Force
    foreach ($entry in $entries) {
        if ($OnlyNames.Count -gt 0 -and ($OnlyNames -notcontains $entry.Name)) { continue }
        $dstPath = Join-Path $DstDir $entry.Name
        if ((Test-Path -LiteralPath $dstPath) -and (-not $OverwriteExisting)) {
            $skipped++
            continue
        }
        if ($entry.PSIsContainer) {
            if (Test-Path -LiteralPath $dstPath) { Remove-Item -LiteralPath $dstPath -Recurse -Force }
            Copy-Item -LiteralPath $entry.FullName -Destination $dstPath -Recurse -Force
        } else {
            Copy-Item -LiteralPath $entry.FullName -Destination $dstPath -Force
        }
        $copied++
    }
    return @{ copied = $copied; skipped = $skipped }
}

function Merge-JsonKeyMap([string]$SrcFile, [string]$DstFile, [string]$RootKey, [bool]$OverwriteExisting, [string]$DestRoot) {
    $srcRaw = Normalize-Content ([System.IO.File]::ReadAllText($SrcFile, $utf8NoBom)) $DestRoot
    if ($OverwriteExisting -or -not (Test-Path -LiteralPath $DstFile)) {
        Write-Utf8NoBom $DstFile $srcRaw
        return "written"
    }
    $srcObj = $srcRaw | ConvertFrom-Json
    $dstRaw = ([System.IO.File]::ReadAllText($DstFile, $utf8NoBom)).TrimStart([char]0xFEFF)
    $dstObj = $dstRaw | ConvertFrom-Json
    if ([string]::IsNullOrEmpty($RootKey)) {
        foreach ($prop in $srcObj.PSObject.Properties) {
            if (-not $dstObj.PSObject.Properties[$prop.Name]) {
                $dstObj | Add-Member -NotePropertyName $prop.Name -NotePropertyValue $prop.Value
            }
        }
    } else {
        if (-not $dstObj.PSObject.Properties[$RootKey]) {
            $dstObj | Add-Member -NotePropertyName $RootKey -NotePropertyValue ([pscustomobject]@{})
        }
        foreach ($prop in $srcObj.$RootKey.PSObject.Properties) {
            if (-not $dstObj.$RootKey.PSObject.Properties[$prop.Name]) {
                $dstObj.$RootKey | Add-Member -NotePropertyName $prop.Name -NotePropertyValue $prop.Value
            }
        }
    }
    Write-Utf8NoBom $DstFile ($dstObj | ConvertTo-Json -Depth 12)
    return "merged"
}

Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host "   UltimateGravity v6.6.2 — Modular Architecture Installer        " -ForegroundColor Cyan
Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host "Target Directory : $targetRoot" -ForegroundColor Yellow

# Interactive mode selection when -Mode is omitted
if ([string]::IsNullOrWhiteSpace($Mode)) {
    Write-Host "`nSelect an installation profile:" -ForegroundColor Green
    Write-Host "  [1] full-overwrite : Full architecture (overwrite conflicts) + install bundled plugins & ready-to-use MCP config"
    Write-Host "  [2] full-merge     : Full architecture, preserve existing skills, plugins, MCP servers & custom rules (Recommended)"
    Write-Host "  [3] core-only      : 6 Agent Roles + Harness (scripts/hooks/benchmarks/bin) + 22 Active (+8 Archived) Skills (no GEMINI.md/plugins/MCP)"
    Write-Host "  [4] skills-only    : Curated Active Skills catalog only (all 22 or specific skills; zero changes to rules/agents/hooks/MCP)"
    $choice = Read-Host "`nEnter choice [1-4] (default: 2)"
    switch ($choice.Trim()) {
        "1" { $Mode = "full-overwrite" }
        "3" { $Mode = "core-only" }
        "4" { $Mode = "skills-only" }
        default { $Mode = "full-merge" }
    }
    if ($Mode -eq "skills-only" -and [string]::IsNullOrWhiteSpace($Skills)) {
        $Skills = Read-Host "Optional: comma-separated skill names (e.g. fullstack,qa-audit,antislop-ui) or press Enter for ALL 22"
    }
}

$skillFilter = @()
if (-not [string]::IsNullOrWhiteSpace($Skills)) {
    $skillFilter = @($Skills.Split(",") | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne "" })
}

Write-Host "`nSelected Profile : $Mode" -ForegroundColor Cyan
if ($skillFilter.Count -gt 0) {
    Write-Host "Skill Filter     : $($skillFilter -join ', ')" -ForegroundColor Cyan
}

if ($Mode -eq "full-overwrite" -and -not $Yes) {
    $confirm = Read-Host "Mode 'full-overwrite' replaces conflicting files (with automatic backup). Proceed? [y/N]"
    if ($confirm -notmatch '^(y|yes)$') {
        Write-Host "Installation cancelled by user." -ForegroundColor Yellow
        exit 0
    }
}

# 1. Prerequisite Checks
Write-Host "`n[1/6] Checking runtime prerequisites..." -ForegroundColor Green
if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Host "  [OK] Node.js : $(& node -v)" -ForegroundColor Green
} else {
    Write-Warning "Node.js not found on PATH. Hooks and bench-runner require Node.js v18+ (https://nodejs.org)."
}
if (Get-Command python -ErrorAction SilentlyContinue) {
    Write-Host "  [OK] Python  : $(& python --version 2>&1)" -ForegroundColor Green
} else {
    Write-Warning "Python not found on PATH. Optional watermark sanitizer requires Python 3.10+."
}

# 2. Automatic Safety Backup
if ((Test-Path -LiteralPath $targetRoot) -and ($Mode -ne "skills-only")) {
    $backupDir = "$targetRoot.backup-$timestamp"
    Write-Host "`n[2/6] Backing up existing core configs to: $backupDir" -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    foreach ($f in @("GEMINI.md", "config\hooks.json", "config\mcp_config.json")) {
        $srcF = Join-Path $targetRoot $f
        if (Test-Path -LiteralPath $srcF) {
            Copy-Item -LiteralPath $srcF -Destination (Join-Path $backupDir (Split-Path $f -Leaf)) -Force
        }
    }
} else {
    Write-Host "`n[2/6] Skipping backup (fresh install or non-destructive skills-only mode)." -ForegroundColor DarkGray
}

# 3. Ensure Base Target Directories
Write-Host "`n[3/6] Preparing target directories..." -ForegroundColor Green
$dirs = @($targetRoot, (Join-Path $targetRoot "config"), (Join-Path $targetRoot "config\skills"))
if ($Mode -ne "skills-only") {
    $dirs += @(
        (Join-Path $targetRoot "bin"),
        (Join-Path $targetRoot "benchmarks"),
        (Join-Path $targetRoot "config\agents"),
        (Join-Path $targetRoot "scripts"),
        (Join-Path $targetRoot "scripts\logs"),
        (Join-Path $targetRoot "tools\watermarks-remover"),
        (Join-Path $targetRoot "antigravity\file-history"),
        (Join-Path $targetRoot "antigravity\tasks"),
        (Join-Path $targetRoot "antigravity\workspace-index")
    )
}
if ($Mode -in @("full-overwrite", "full-merge")) {
    $dirs += (Join-Path $targetRoot "config\plugins")
}
foreach ($d in $dirs) {
    if (-not (Test-Path -LiteralPath $d)) { New-Item -ItemType Directory -Path $d -Force | Out-Null }
}

# 4. Install Selected Layers
Write-Host "`n[4/6] Installing components for profile '$Mode'..." -ForegroundColor Green
$overwrite = ($Mode -eq "full-overwrite")

# 4a. Skills (all 4 modes)
$skRes = Copy-TreeMode (Join-Path $currentDir "config\skills") (Join-Path $targetRoot "config\skills") $overwrite $skillFilter
Write-Host "  [OK] Skills   : $($skRes.copied) installed, $($skRes.skipped) preserved/skipped." -ForegroundColor Green

# 4b. Roles & Harness (full-overwrite, full-merge, core-only)
if ($Mode -in @("full-overwrite", "full-merge", "core-only")) {
    $agRes = Copy-TreeMode (Join-Path $currentDir "config\agents") (Join-Path $targetRoot "config\agents") $overwrite
    Write-Host "  [OK] Agents   : $($agRes.copied) installed, $($agRes.skipped) preserved." -ForegroundColor Green

    Copy-Item -Path (Join-Path $currentDir "bin\*") -Destination (Join-Path $targetRoot "bin") -Recurse -Force
    Copy-Item -Path (Join-Path $currentDir "benchmarks\*") -Destination (Join-Path $targetRoot "benchmarks") -Recurse -Force
    if (Test-Path (Join-Path $currentDir "tools\watermarks-remover")) {
        Copy-Item -Path (Join-Path $currentDir "tools\watermarks-remover\*") -Destination (Join-Path $targetRoot "tools\watermarks-remover") -Recurse -Force
    }
    foreach ($doc in @("agent-principles.md", "SKILL_ROUTER.md", "ON_DEMAND_REGISTRY.md", "FUTURE_SKILLS_BACKLOG.md", "VIOLATIONS_LEDGER.md")) {
        $srcDoc = Join-Path $currentDir "config\$doc"
        $dstDoc = Join-Path $targetRoot "config\$doc"
        if ((Test-Path -LiteralPath $srcDoc) -and ($overwrite -or -not (Test-Path -LiteralPath $dstDoc))) {
            Write-Utf8NoBom $dstDoc (Normalize-Content ([System.IO.File]::ReadAllText($srcDoc, $utf8NoBom)) $targetRoot)
        }
    }
    if (Test-Path (Join-Path $currentDir "config\archive\skills")) {
        $arRes = Copy-TreeMode (Join-Path $currentDir "config\archive\skills") (Join-Path $targetRoot "config\archive\skills") $overwrite
        Write-Host "  [OK] Archive  : $($arRes.copied) on-demand skills installed, $($arRes.skipped) preserved." -ForegroundColor Green
    }
    if (Test-Path (Join-Path $currentDir "CHANGELOG.md")) {
        Copy-Item -Path (Join-Path $currentDir "CHANGELOG.md") -Destination (Join-Path $targetRoot "CHANGELOG.md") -Force
    }

    # Hooks (overwrite or safe key-merge)
    $hookState = Merge-JsonKeyMap (Join-Path $currentDir "config\hooks.json") (Join-Path $targetRoot "config\hooks.json") "" $overwrite $targetRoot
    Write-Host "  [OK] Hooks    : $hookState (config/hooks.json)." -ForegroundColor Green

    # Scripts (normalize user path, UTF-8 without BOM)
    Get-ChildItem -Path (Join-Path $currentDir "scripts") -File | ForEach-Object {
        $raw = [System.IO.File]::ReadAllText($_.FullName, $utf8NoBom)
        Write-Utf8NoBom (Join-Path $targetRoot "scripts\$($_.Name)") (Normalize-Content $raw $targetRoot)
    }
    Write-Host "  [OK] Harness  : scripts/, bin/, benchmarks/, tools/ installed." -ForegroundColor Green
}

# 4c. Global Rules, Plugins & MCP (full-overwrite, full-merge)
if ($Mode -in @("full-overwrite", "full-merge")) {
    $geminiSrc = Normalize-Content ([System.IO.File]::ReadAllText((Join-Path $currentDir "GEMINI.md"), $utf8NoBom)) $targetRoot
    $geminiDst = Join-Path $targetRoot "GEMINI.md"
    if ($overwrite -or -not (Test-Path -LiteralPath $geminiDst)) {
        Write-Utf8NoBom $geminiDst $geminiSrc
        Write-Host "  [OK] Rules    : GEMINI.md installed." -ForegroundColor Green
    } else {
        $sideDst = Join-Path $targetRoot "GEMINI.ultimategravity.md"
        Write-Utf8NoBom $sideDst $geminiSrc
        Write-Host "  [OK] Rules    : Existing GEMINI.md preserved; new rules written to GEMINI.ultimategravity.md for manual merge." -ForegroundColor Yellow
    }

    $plRes = Copy-TreeMode (Join-Path $currentDir "config\plugins") (Join-Path $targetRoot "config\plugins") $overwrite
    Write-Host "  [OK] Plugins  : $($plRes.copied) installed, $($plRes.skipped) preserved." -ForegroundColor Green

    $mcpState = Merge-JsonKeyMap (Join-Path $currentDir "config\mcp_config.template.json") (Join-Path $targetRoot "config\mcp_config.json") "mcpServers" $overwrite $targetRoot
    Write-Host "  [OK] MCP      : $mcpState (config/mcp_config.json)." -ForegroundColor Green

    if ($Mode -eq "full-overwrite") {
        Write-Host "  [TIP] MCP Readiness: set GITHUB_PERSONAL_ACCESS_TOKEN (or GH_TOKEN) and GEMINI_API_KEY in your environment, then sign in via Antigravity Plugins/MCP manager." -ForegroundColor DarkCyan
    }
}

# 5. Register bin/ on User PATH (non-skills-only)
if ($Mode -ne "skills-only") {
    Write-Host "`n[5/6] Checking Windows User PATH..." -ForegroundColor Green
    $binDir = Join-Path $targetRoot "bin"
    $currentUserPath = [Environment]::GetEnvironmentVariable("PATH", "User")
    if ($currentUserPath -notlike "*$binDir*") {
        $newPath = if ([string]::IsNullOrEmpty($currentUserPath)) { $binDir } else { "$currentUserPath;$binDir" }
        [Environment]::SetEnvironmentVariable("PATH", $newPath, "User")
        Write-Host "  [OK] Added $binDir to User PATH." -ForegroundColor Green
    } else {
        Write-Host "  [OK] $binDir already present on User PATH." -ForegroundColor DarkGray
    }
} else {
    Write-Host "`n[5/6] Skipping PATH modification (skills-only mode)." -ForegroundColor DarkGray
}

# 6. Post-Install Verification
Write-Host "`n[6/6] Running post-install verification..." -ForegroundColor Green
$runner = Join-Path $targetRoot "scripts\bench-runner.js"
if (($Mode -ne "skills-only") -and (Get-Command node -ErrorAction SilentlyContinue) -and (Test-Path -LiteralPath $runner)) {
    & node $runner verify-arch
} else {
    $installedSkills = (Get-ChildItem (Join-Path $targetRoot "config\skills") -Directory -ErrorAction SilentlyContinue).Count
    Write-Host "  [OK] Active skills present in $targetRoot\config\skills: $installedSkills" -ForegroundColor Green
}

Write-Host "`n==================================================================" -ForegroundColor Cyan
Write-Host "   [DONE] UltimateGravity v6.6.2 installed ($Mode)!" -ForegroundColor Cyan
Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host "Restart your Antigravity IDE or terminal session to load all updates.`n"
