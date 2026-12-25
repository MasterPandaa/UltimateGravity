# Threat Intelligence Sources & Live Advisory Feeds

Static lists of vulnerabilities become obsolete rapidly. This guide provides primary threat intelligence repositories, APIs, and query procedures to maintain fresh security telemetry during audits.

---

## 1. Primary Vulnerability Databases

1. **CISA Known Exploited Vulnerabilities (KEV) Catalog**:
   - URL: `https://www.cisa.gov/known-exploited-vulnerabilities-catalog`
   - JSON Feed: `https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json`
   - Standard: Represents zero-days and vulnerabilities actively leveraged in real-world attacks. Query the JSON feed directly via PowerShell (`Invoke-RestMethod`) to correlate installed Windows software against active CVEs.
2. **Microsoft Security Response Center (MSRC)**:
   - URL: `https://msrc.microsoft.com/update-guide`
   - Standard: Primary source for monthly Patch Tuesday advisories, Windows OS zero-days, and security updates for Microsoft Edge, Defender, and kernel components.
3. **National Vulnerability Database (NVD / NIST)**:
   - URL: `https://nvd.nist.gov/`
   - Standard: Definitive CVSS v3.1 / v4 scoring and CWE taxonomic classifications.
4. **GitHub Security Advisories (GHSA)**:
   - URL: `https://github.com/advisories`
   - Standard: Real-time supply-chain intelligence across npm, PyPI, Go, Composer, and NuGet packages.
5. **Google Chrome Releases Blog**:
   - URL: `https://chromereleases.googleblog.com/search/label/Stable%20updates`
   - Standard: Tracks zero-day in-the-wild exploitation of Chromium V8 and WebRTC engines.
6. **OWASP Cheat Sheet Series**:
   - URL: `https://cheatsheetseries.owasp.org/`
   - Repository: `https://github.com/OWASP/CheatSheetSeries`
   - Standard: Authoritative single source of truth (SSoT) for developer-centric secure coding implementation, defensive architecture patterns, and remediation guides.
7. **HackTricks Knowledge Base**:
   - URL: `https://book.hacktricks.xyz`
   - Repository: `https://github.com/HackTricks-wiki/hacktricks`
   - Standard: Authoritative community knowledge base for Windows/Linux/Cloud privilege escalation vectors, binary protections, and infrastructure attack surfaces.

---

## 2. Fresh Intel Query Procedure (Phase 1 Audit Gate)

Before finalizing any audit report, execute live web searches using current year and month parameters:
- `"<Current Month> <Current Year> Patch Tuesday exploited zero-day Windows"`
- `"CISA KEV added <Current Month> <Current Year>"`
- `"Google Chrome stable update CVE zero-day in the wild <Current Month> <Current Year>"`
- `"<Installed Language / Framework> security advisory <Current Year>"`

---

## 3. Composite CVE Triage Gate (CVSS + EPSS + CISA KEV + SSVC v2)

> **Pattern Origin**: Absorbed from `mukul975/cve-mcp-server` (§8 External Proposal Protocol).

Never prioritize CVE remediation solely on raw CVSS base scores. After confirming AST call-graph reachability:
1. **CISA KEV Hard Override**: Any reachable CVE present in the CISA Known Exploited Vulnerabilities catalog automatically escalates to **Immediate Action**, regardless of medium CVSS score.
2. **EPSS & OSV.dev Correlation**: Pair CVSS with **EPSS** exploitation probability (high EPSS signals real-world exploit momentum) and **OSV.dev / GHSA** ecosystem fix availability.
3. **SSVC v2 Gated Decision**: Classify final action into SSVC v2 outcomes (`Act` / `Attend` / `Track*` / `Track`) based on Exploitation status, Automatable reachability, Technical Impact, and Mission Impact.

---

## 4. Automated Lockfile & KEV Watch (`scripts/cvewatch.py`)

> **Pattern Origin**: Absorbed from `kerlos/cve-monitor` (MIT, pure Python stdlib; statically audited for zero hidden Unicode, zero sensitive host reads, and argument-array `subprocess.run`).

Use `scripts/cvewatch.py` for lightweight dependency CVE/GHSA monitoring across Windows/macOS/Linux without installing heavy scanners:
- **Supported Lockfiles**: `package-lock.json`, `pnpm-lock.yaml`, `bun.lock`, `yarn.lock`, `requirements*.txt`, and `go.mod` (optional `osv-scanner` adds Cargo/Poetry/uv/Maven/Composer/containers).
- **Subcommands**: `doctor`, `scan`, `verify`, `status`, `mark`, `ack`, `notify`, `example-config`.
  ```powershell
  python C:\Users\Luthfi\.gemini\config\skills\mode-security\scripts\cvewatch.py doctor
  python C:\Users\Luthfi\.gemini\config\skills\mode-security\scripts\cvewatch.py scan --help
  ```
- **Data Sources & Alert Policy**: Matches exact versions against **OSV.dev** (GHSA/PyPA/Go/Debian/Ubuntu/Alpine) + **CISA KEV** (6h cache) + optional **NVD CPE**; alerts on critical severity, actively exploited KEV entries, or high severity with critical impact (RCE/auth bypass/credential leak). Never fails silently on partial checks and confirms remediation via `verify` rescans.
- **Privacy Boundary**: Transmits only package names/versions to OSV (or CPEs to NVD when configured). Never uploads source code or reads secrets outside caller-configured env vars.

---

## Nuclei Security Scanner: Template-Based Vulnerability Assessment

Automates vulnerability discovery across web applications, APIs, and cloud endpoints using community-curated YAML templates from ProjectDiscovery Nuclei.

### 1. Operating Rules & Safety Bounds

> [!CAUTION]
> Strictly scan only authorized staging, internal, or development domains (e.g. `localhost`, `*.test`, `*.staging.internal`). Never scan third-party production systems without explicit user consent.

- **Non-Destructive Scanning by Default**: Always exclude intrusive/DoS templates. Use severity filtering (`-s low,medium,high,critical`).
- **Structured JSON Output**: Always run with `-json-export` or `-o report.json` so findings can be parsed deterministically.

### 2. Standard Command Execution Patterns

1. **Initial Vulnerability & CVE Scan**:
   ```bash
   nuclei -u https://staging.target.local -s medium,high,critical -json-export nuclei-findings.json
   ```
2. **API & Misconfiguration Scan**:
   ```bash
   nuclei -u https://api.target.local -t misconfiguration/,exposures/,vulnerabilities/ -o api-scan.txt
   ```
3. **Targeted Security Header Audit**:
   ```bash
   nuclei -u https://target.local -t http/miscellaneous/missing-headers.yaml
   ```

### 3. Finding Reporting Format

When findings are reported to the user or QA log:
- **Template ID**: Name of the vulnerability pattern (e.g., `cve-2023-xxxx`, `cors-misconfiguration`).
- **Severity**: CRITICAL / HIGH / MEDIUM / LOW / INFO.
- **Matched Endpoint**: Full URL and HTTP verb (`POST /api/v1/auth/reset`).
- **Remediation**: Concrete code patch or configuration change to neutralize the issue.
