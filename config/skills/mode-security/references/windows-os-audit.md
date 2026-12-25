# Windows OS Security Audit & Behavioral IoC Threat Matrix

## Table of Contents
1. Windows Security Audit
2. Audit with web project scanning for webshells and exposed .env files
3. Windows Threat & Behavioral IoC Reference Matrix

## Windows Security Audit

A methodical, evidence-first, read-only Windows security auditing system. Collects host telemetry, verifies OS hardening baselines, checks local developer and AI agent attack surfaces (MCP, LiteLLM), correlates software against live CVEs via CISA KEV, and outputs structured audit artifacts (`audit.json` and `findings.csv`).

### Core Principles

1. **Read-Only by Default**: Telemetry collection is strictly read-only and non-destructive. Remediation actions require explicit user approval per command (Phase 6).
2. **Behavior Over Static Names**: Malware mutates signatures continuously. Hunting focuses on behavioral mechanisms (persistence, unquoted service paths, IFEO hijacking, socket listeners, and user-writable execution paths) rather than static names (`references/the Threat Matrix section below`).
3. **Multi-Tiered Evidence**: Single anomalies rarely prove an infection. Findings are categorized into **Confirmed**, **Suspicious**, or **Informational**.
4. **Live Threat Intelligence**: Static CVE lists age rapidly. Always execute live correlation against CISA KEV and current-month Patch Tuesday zero-days (`references/threat-intel-sources.md`).
5. **AI Agent & MCP Surface Defense**: Audit local AI agent configurations (`claude_desktop_config.json`, `.cursor/mcp.json`, LiteLLM port 4000, Ollama port 11434) for unpinned packages, cleartext secrets, and broad network bindings (`references/dev-stack-and-ai.md`).

---

### Operating Modes

- **Mode A (Direct Shell Access)**: Execute PowerShell collectors directly via `run_command`.
- **Mode B (Assisted Offline Mode)**: Provide the PowerShell audit script command for the user to run elevated, then ingest the exported `findings.csv` and `audit.json` for analysis and reporting.

---

### Standard 6-Phase Audit Workflow

```mermaid
flowchart TD
    P0["<b>Phase 0: Scope & Privilege</b><br/>Verify Admin elevation & user symptom context"]
    --> P1["<b>Phase 1: Live Threat Intel</b><br/>Run Get-KevMatches.ps1 & search current zero-days"]
    --> P2["<b>Phase 2: Telemetry Baseline</b><br/>Execute Invoke-WinSecAudit.ps1 (-Quick or Full)"]
    --> P3["<b>Phase 3: Domain Deep-Dives</b><br/>Audit Hardening, Dev Stack, AI/MCP, Disks"]
    --> P4["<b>Phase 4: Correlation & Triage</b><br/>Synthesize multi-source signals (Confirmed/Suspicious)"]
    --> P5["<b>Phase 5: Structured Report</b><br/>Generate report via `references/playbook.md`"]
    --> P6["<b>Phase 6: Consented Remediation</b><br/>Present surgical fixes with rollback steps upon user approval"]
```

#### Phase 0: Scope & Privilege Assessment
- Check elevation: Running as Administrator is required to inspect BitLocker volumes, Defender exclusions, SMB configuration, and Security EventLogs.
- Document user context: Are there active symptoms (high CPU, fan noise, suspicious pop-ups, leaked tokens)? Active symptoms prioritize Phase 4 triage.

#### Phase 1: Live Threat Intelligence & KEV Refresh
- Query the official CISA KEV JSON feed directly via PowerShell to correlate locally installed software:
  ```powershell
  (Invoke-RestMethod 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json').vulnerabilities | Where-Object { $_.vendorProject -match 'Microsoft|Google|Mozilla|Node' } | Select-Object -First 20 cveID,product,dateAdded
  ```
- Cross-reference with current-month Patch Tuesday zero-days and Chromium V8 advisories (`references/threat-intel-sources.md`).

#### Phase 2: Telemetry Baseline Collection
Run read-only native PowerShell checks for Defender, BitLocker, HVCI, and firewall posture:
```powershell
Get-MpComputerStatus | Select-Object AMServiceEnabled,RealTimeProtectionEnabled,IoavProtectionEnabled,AntivirusSignatureLastUpdated
Get-CimInstance -Namespace root\Microsoft\Windows\DeviceGuard -ClassName Win32_DeviceGuard | Select-Object SecurityServicesRunning
Get-NetFirewallProfile | Select-Object Name,Enabled
```
powershell -ExecutionPolicy Bypass -File scripts\Invoke-WinSecAudit.ps1 -Quick -OutDir "C:\path\to\output"

## Audit with web project scanning for webshells and exposed .env files
powershell -ExecutionPolicy Bypass -File scripts\Invoke-WinSecAudit.ps1 -Quick -WebRoot "C:\xampp\htdocs","D:\projects"
```
The script writes two machine-readable artifacts:
- `audit.json`: Complete raw configuration and process telemetry.
- `findings.csv`: Categorized findings with severity, area, evidence, and remediation advice.

#### Phase 3: Domain Deep-Dive References
Consult dedicated references based on audit scope:
- **OS Hardening & Protection**: `Section 7 below` (HVCI, LSA Protection, CFA, 10 Core ASR rules).
- **Behavioral Threat Hunting**: `references/the Threat Matrix section below` (IoCs for Trojans, RATs, Cryptojackers, LOLBins).
- **Developer Stack & AI / MCP Security**: `references/dev-stack-and-ai.md` (PHP, Node, Next.js, Cursor/Claude MCP, Ollama/LiteLLM ports).
- **Disk, Boot & Partitions**: `Section 7 below` (GPT/UEFI, SMART counters, WinRE, BitLocker).

#### Phase 4: Correlation & Triage
- Correlate signals across domains (e.g. Unsigned binary in `%TEMP%` + persistent Run key + outbound connection to foreign IP).
- Identify common development false positives (Docker, Node, Laragon opening local dev ports).

#### Phase 5: Structured Report Delivery
- Format findings adhering strictly to ``references/playbook.md``.
- Group by severity: **Critical**, **High**, **Medium**, **Low**, and **Info**.
- Always mask plaintext secrets and credentials.

#### Phase 6: Consented Remediation
- Present exact PowerShell remediation commands alongside reversible rollback procedures.
- **Never modify configurations or delete files without explicit confirmation per action.**

---

### Windows Hardening Baselines (Defender ASR, VBS/HVCI, LSA, BitLocker, Disk)
- **ASR Rules**: Audit (mode `2`) before blocking (mode `1`) on dev hosts; cover BYOVD, LSASS credential theft, obfuscated scripts, Office child-process/macro abuse, ransomware, and WMI persistence.
- **VBS / HVCI & LSA**: Verify `Win32_DeviceGuard` (`VirtualizationBasedSecurityStatus = 2`, `SecurityServicesRunning` includes `2`) and `HKLM:\SYSTEM\CurrentControlSet\Control\Lsa\RunAsPPL` (`1` or `2`).
- **Ransomware & Encryption**: Check `(Get-MpPreference).EnableControlledFolderAccess`, `vssadmin list shadows`, offline 3-2-1 backups, and `Get-BitLockerVolume` (`ProtectionStatus = On`).
- **Boot & Disk**: Verify GPT + UEFI Secure Boot (`Confirm-SecureBootUEFI`), WinRE (`reagentc /info`), and SMART health (`Get-Disk`).

---

## Windows Threat & Behavioral IoC Reference Matrix

This reference maps Windows threat categories and attacker techniques to observable behavioral Indicators of Compromise (IoCs), live telemetry checks, and verified hardening mitigations.

---

### 1. Malware & Behavioral IoC Matrix

| Threat Category | Behavioral Mechanism & Windows Telemetry Signatures | Telemetry / Audit Command | Defensive Hardening & Remediation |
|---|---|---|---|
| **Ransomware & Wiper** | Mass file extension mutation, deletion of Volume Shadow Copies (`vssadmin delete shadows`), tampering with BCD (`bcdedit /set {default} recoveryenabled No`), killing AV/backup processes, and external staging. | `Get-MpPreference` (`EnableControlledFolderAccess`), `vssadmin list shadows`, `Get-BitLockerVolume`, inspection of shadow storage (`Win32_ShadowStorage`). | Enable Controlled Folder Access (mode `1`), Microsoft Defender Tamper Protection, BitLocker (XTS-AES 256), and immutable/offline 3-2-1 backups. |
| **Rootkit & Kernel Exploit** | Malicious kernel drivers (`.sys`), Bring Your Own Vulnerable Driver (BYOVD) abuse, bootkit MBR/VBR overwrites, and unsigned kernel modules. | `Win32_DeviceGuard` (`SecurityServicesRunning` includes `2` for HVCI), `Confirm-SecureBootUEFI`, Microsoft Vulnerable Driver Blocklist enabled. | Enable Memory Integrity (HVCI), Secure Boot (UEFI), and enforce Microsoft Vulnerable Driver Blocklist. |
| **RAM Scraper & Credential Dumper** | Opening handles to `lsass.exe` to harvest NTLM hashes or plaintext memory (e.g. Mimikatz), browser password scraping, DPAPI blob extraction. | `HKLM:\SYSTEM\CurrentControlSet\Control\Lsa` -> `RunAsPPL` (`1` or `2`), `SecurityServicesRunning` includes `1` (Credential Guard). | Enforce LSA Protection as Protected Process Light (`RunAsPPL = 1` or `2`), enable Windows Defender Credential Guard. |
| **Fileless Malware & LOLBins** | Living-off-the-Land Binaries (`powershell.exe -enc`, `mshta.exe`, `rundll32.exe`, `certutil -urlcache`, `bitsadmin /transfer`, `wscript.exe`), script injection into legitimate system processes. | PowerShell console history inspection, Event ID 4104 (Script Block Logging), Defender ASR Rules (`5beb7efe-fd9a-4556-801d-275e5ffc04cc` for obfuscated scripts). | Enable PowerShell Script Block Logging, Constrained Language Mode (CLM), and ASR rules blocking obfuscated scripts and LOLBin child spawns. |
| **Trojan, RAT & Backdoor** | Execution from user-writable directories (`%APPDATA%`, `%TEMP%`, `C:\Users\Public`), persistence in Run/RunOnce registry keys, IFEO Debugger hijacking, and periodic C2 network beacons. | `Get-CimInstance Win32_StartupCommand`, `Get-NetTCPConnection -State Established`, checking IFEO registry keys (`HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options`). | Isolate unknown binaries, verify Authenticode signatures (`Get-AuthenticodeSignature`), check hash on VirusTotal, purge rogue Run keys. |
| **Botnet & Cryptojacker** | High idle CPU/GPU consumption, outbound connections to mining pool ports (`3333`, `4444`, `5555`, `7777`, `14444`), periodic task scheduling, rogue Docker containers. | Sampling process CPU (`Get-Process | Sort-Object CPU -Descending`), monitoring outbound TCP connections to non-standard ports. | Block outbound Stratum mining ports in Windows Firewall, inspect and terminate unauthorized mining tasks and rogue containers. |
| **Keylogger, Spyware & Stalkerware** | Input hook installation (`SetWindowsHookEx`), unauthorized background audio/camera access, broad browser extension permissions (`<all_urls>`, `nativeMessaging`). | Query Windows Privacy registry for active sensor usage (`InUseNow` on Microphone/Camera/Location), audit installed browser extensions in user profiles. | Revoke global app permissions in Windows Privacy settings, uninstall unverified browser extensions, enforce ASR LSASS blocking. |
| **USB "Shortcut Virus" & Removable Worms** | Hiding real folders on USB drives (`attrib +h +s`), replacing them with `.lnk` shortcut files executing malicious VBS/PowerShell payloads. | Inspect removable drive volumes for hidden folders paired with identical `.lnk` files, inspect AutoRun configurations. | Never click `.lnk` shortcuts on external USB drives; unhide original files via `attrib -h -s /s /d X:\*.*` only after AV disinfection; disable AutoPlay. |
| **Adware, Malvertising & Rogue Root CAs** | Browser hijackers, proxy auto-config (PAC) redirection, DNS tampering, rogue local MITM Root Certificates (e.g., Fiddler, Charles, distrusted eMudhra CAs). | `Get-ChildItem Cert:\LocalMachine\Root`, `Get-DnsClientServerAddress`, inspection of `C:\Windows\System32\drivers\etc\hosts`. | Remove untrusted root CAs from `Cert:\LocalMachine\Root`, lock DNS to authenticated resolvers (1.1.1.1, 9.9.9.9), verify `hosts` file integrity. |
| **Logic Bomb** | Dormant destructive code scheduled to execute upon specific conditions (e.g. date, employee termination, missing check-in ping). | Audit non-Microsoft Scheduled Tasks, WMI `__EventConsumer` subscriptions, and CI/CD cron jobs. *Note: Pure logic bombs cannot be detected by signature prior to triggering.* | Rigorous code reviews, strict principle of least privilege, dual-authorization on scheduled maintenance scripts, immutable backups. |

---

### 2. Evidence Grading Standard

Every finding during a Windows Security Audit must be graded into one of three confidence tiers:

1. **Confirmed (`Terkonfirmasi`)**:
   - Supported by $\ge 2$ independent telemetry signals (e.g., unsigned binary in `%TEMP%` + persistent Run key + outbound connection to suspicious IP).
   - Confirmed by Microsoft Defender active malware threat event that failed automatic remediation.
   - Known malicious hash verified via threat intelligence.
2. **Suspicious (`Mencurigakan`)**:
   - Single strong behavioral anomaly (e.g., IFEO Debugger hijacking a system utility, WMI ActiveScript consumer, unsigned kernel driver).
   - Legitimate software exhibiting risky configuration (e.g., development server binding to `0.0.0.0`).
3. **Informational (`Informasi`)**:
   - Hardening gap without evidence of active exploitation (e.g., UAC enabled at default instead of Always Notify, Controlled Folder Access in Audit mode).

---

### 3. Wazuh XDR / SIEM Behavioral Heuristics: File Integrity Monitoring (FIM) & Telemetry

Absorbed from Wazuh Open-Source XDR/SIEM behavioral rules for Windows endpoints:

1. **File Integrity Monitoring (FIM) for Developer & Agent Assets**:
   - **Target Paths**: `%USERPROFILE%\.ssh`, `%USERPROFILE%\.gemini`, `%APPDATA%\antigravity\mcp`, `.git\hooks`.
   - **Behavioral Invariants**: Cryptographic hash mismatches, unexpected file creation, or unauthorized ACL/permission changes (`icacls`) on private keys and MCP configurations indicate credential tampering or token exfiltration attempts.
   - **Audit Strategy**: Cross-reference file modification timestamps against active agent sessions and known developer git operations.

2. **Sysmon & Windows Event Correlation**:
   - **Process Creation Anomalies (Event ID 1)**: Inspect parent-child relationships where development runtimes (`node.exe`, `python.exe`, `npm`) spawn unexpected interactive shells (`cmd.exe`, `powershell.exe`) with base64 encoded parameters (`-enc`) or download cradles (`iwr`, `curl`, `certutil`).
   - **Network Beaconing (Event ID 3)**: Correlate processes running from `%TEMP%` or `%APPDATA%` initiating outbound TCP handshakes to non-standard ports or unregistered external IP addresses.
   - **Rule Alignment**: Direct mapping to MITRE ATT&CK T1059 (Command and Scripting Interpreter) and T1562 (Impair Defenses).

---

### 4. SwiftOnSecurity & Atomic Red Team High-Signal Telemetry Matrix

Absorbed from `SwiftOnSecurity/sysmon-config` and `redcanaryco/atomic-red-team` (§8 External Proposal Protocol):

#### A. High-Signal Process Creation Filters (Sysmon Event ID 1 / Windows 4688)
Exclude benign Microsoft background noise; alert on high-confidence attacker execution patterns:
1. **LOLBin Abuses (MITRE ATT&CK T1218 / T1059)**:
   - `certutil.exe` with `-urlcache`, `-split`, or `-decode` flags (file download cradles).
   - `mshta.exe` executing inline VBScript or remote URLs (`http://`, `https://`).
   - `regsvr32.exe` invoking `scrobj.dll` or `/s /n /u /i:` remote scriptlets (Squiblydoo).
   - `rundll32.exe` executing ordinal exports from `%TEMP%` or `%APPDATA%`.
   - `bitsadmin.exe` with `/transfer` or PowerShell `Start-BitsTransfer` jobs.
2. **Suspicious Parent-Child Execution**:
   - Web servers (`w3wp.exe`, `nginx.exe`, `node.exe`) or database processes (`postgres.exe`, `mysqld.exe`) spawning interactive command shells (`cmd.exe`, `powershell.exe`).
   - Office applications (`winword.exe`, `excel.exe`) spawning script interpreters (`wscript.exe`, `cscript.exe`, `powershell.exe`).
3. **Obfuscated PowerShell Invariants (MITRE ATT&CK T1059.001)**:
   - Base64 encoded commands: `-enc`, `-EncodedCommand`, `-ec`.
   - Bypassing execution policies without elevation: `-ExecutionPolicy Bypass -NoProfile -WindowStyle Hidden`.

#### B. Suspicious File & Registry Telemetry (Sysmon Event IDs 11, 12, 13)
1. **Persistence in Autostart (MITRE ATT&CK T1547.001)**:
   - Writes to `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` or `RunOnce`.
   - Image File Execution Options (IFEO) `Debugger` values registered against accessibility binaries (`utilman.exe`, `sethc.exe`, `magnify.exe`).
2. **Dropper Staging in Ephemeral Dirs (MITRE ATT&CK T1074.001)**:
   - Executables (`.exe`, `.dll`, `.ps1`, `.bat`) dropped directly into `C:\Users\Public\`, `C:\ProgramData\`, or `%TEMP%` without an installer parent process.
