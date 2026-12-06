---
name: clone
description: "[Reverse Engineering & Reconstruction] Reverse engineer native, managed, Electron/JavaScript, packaged, firmware, and browser targets with REA using shipped-artifact or runtime evidence. DO NOT USE for ordinary source-repository architecture analysis."
---

# Clone / REA: Evidence-Driven Reverse Engineering

Use REA only when claims depend on shipped binaries, packages, decompilation, or passive runtime evidence. For ordinary source repositories, use standard codebase tools instead.

## Core Protocol
1. **Wake On-Demand**: Wake the `rea` MCP server via `node C:\Users\Luthfi\.gemini\scripts\mcp-profile.js enable rea` only when REA tools are absent, or use the CLI fallback `npx -y rea-agents@latest analyze-javascript-application <abs-path> --json` for JS/ASAR targets.
2. **Route by Target Type**:
   - JS / Electron / ASAR -> `analyze_javascript_application`
   - Archives (ZIP/APK/IPA/MSIX/DMG) & Native Binaries -> `open_binary` -> focused tools (`binary_overview`, `inspect_artifact`)
   - Android APK code/classes -> `inspect_android_package`
   - Managed PE/CLI -> `inspect_managed_artifact`
   - Firmware -> `inspect_firmware_regions` / `extract_firmware`
   - Live user-owned Browser / Electron -> `list_browser_targets` / `list_electron_targets`
3. **Summary-First & Evidence Ledger**: Start with default inline Evidence, avoid duplicate calls, and separate observations, inferences, and unknowns with explicit Evidence IDs.
4. **Cleanup**: Close opened native sessions via `close_binary` when finished.

## References (1-Hop)
- Full setup, diagnostics, IDA/NativeAOT, and multi-stage investigation SOP: `references/rea-playbook.md`
- Native binaries, managed assemblies, archives: `references/native-and-artifacts.md`
- ASARs, extracted JS, feature tracing: `references/javascript-applications.md`
- Android APK declarations & static references: `references/android-applications.md`
- Passive browser/Electron runtime observation: `references/runtime-observation.md`
- Evidence paging, comparisons, residual unknowns: `references/evidence-workflows.md`
