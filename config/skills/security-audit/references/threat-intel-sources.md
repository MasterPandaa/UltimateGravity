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
