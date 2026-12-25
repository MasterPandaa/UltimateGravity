---
name: mode-security
description: "[Security Audit] Audit application, API and Windows system security: data, secret, password and token leaks, SAST, OWASP, external apps, repos, installers, RAM and orphan-process leaks, hardening. DO NOT USE for secure-coding review of your own app code while building it (use antislop-code)."
---

# Mode-Security — AppSec, Pentest, Leaks, SAST & Windows Hardening

> Invariant: Two-pass adversarial verification (Taint Discovery -> False-Positive Critic). Never print plaintext secrets; hold release veto on verified Critical/High findings.

## 1. Security Audit Protocol
- **Scope**: OWASP Top 10 & API pentesting, SAST, secret/password/token leak hunting, supply-chain auditing (skills, MCPs, external apps, repos, installers), Windows OS hardening, and host RAM/orphan-process leak defense.
- **Boundary**: Route routine secure-coding review of your own application code while building to `/antislop-code`.
- **Verification Gate**: Apply the 7-Question False-Positive Validation Gate, Call-Graph Reachability Triage, `scripts/security_scanner.py`, and `scripts/cvewatch.py` before escalating findings.

## References (1-Hop)
- `references/playbook.md` — Read when planning an end-to-end security assessment, testing OWASP Top 10 / API Top 10 / LLM Top 10 (SQLi, IDOR/BOLA, SSRF, XSS, auth, RLS), or server hardening.
- `references/deepsec-audit-workflow.md` — Read when running Two-Pass Adversarial Audits, 7-Question False-Positive Gates, or ScopeGuard checks.
- `references/multi-tier-leak-defense.md` — Read when hunting secret/credential leaks, token exposure, or daemon leaks across host and runtime.
- `references/windows-memory-leak.md` — Read when profiling Windows RAM leaks, working set growth, GDI/USER handles, and orphan processes.
- `references/windows-os-audit.md` — Read when auditing Windows Defender, BitLocker, HVCI, firewall, Sysmon telemetry, LOLBin abuses, and MITRE ATT&CK IoCs.
- `references/skill-and-mcp-supply-chain-audit.md` — Read when auditing third-party skills, MCPs, untrusted repo pre-execution intake, or installers (`--ignore-scripts` gate) and enforcing autonomy demotion.
- `references/dev-stack-and-ai.md` — Read when auditing AI apps, prompt injection, static model files (`gguf-radar`), and credential boundaries.
- `references/threat-intel-sources.md` — Read when triaging CVEs via CVSS + EPSS + CISA KEV + SSVC v2, running `scripts/cvewatch.py` lockfile/KEV monitoring, or checking HackTricks/OWASP SSoTs.
