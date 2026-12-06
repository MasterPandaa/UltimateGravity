---
name: security-audit
description: "[App, API & Windows OS Security Audit] OWASP Top 10 pentest (SQLi, IDOR, SSRF, XSS), secret leaks, plus Windows OS hardening (Defender, BitLocker, HVCI) and CISA KEV threat hunting. DO NOT USE for routine PR diffs (use code-review)."
---

# Application & API Security Pentest Audit

## Core Protocol
- **Two-Pass Adversarial Audit**: Map attack surface & trust boundaries first, then trace taint (SQLi, IDOR, SSRF, XSS, RCE).
- **Call-Graph Reachability**: Verify AST reachability from entry points before flagging dependency CVEs.
- **Zero Secret Leaks**: Never log or print plaintext credentials; follow `references/playbook.md` for full audit phases.

## References (1-Hop)
`references/asset-audit.md`, `references/deepsec-audit-workflow.md`, `references/dev-stack-and-ai.md`, `references/git-pr-workflow.md`, `references/hardening-guidelines.md`, `references/multi-tier-leak-defense.md`, `references/owasp-top10-cheatsheet.md`, `references/playbook.md`, `references/report-template.md`, `references/skill-and-mcp-supply-chain-audit.md`, `references/threat-intel-sources.md`, `references/threat-matrix.md`, `references/windows-hardening.md`, `references/windows-os-audit.md`, `scripts/security_scanner.py`
