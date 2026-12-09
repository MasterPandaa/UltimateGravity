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
- `references/playbook.md` — Read when executing end-to-end API/app security audit phases or compliance checks.
- `references/deepsec-audit-workflow.md` — Read when running two-pass adversarial taint tracing, STRIDE modeling, or finding schemas.
- `references/owasp-and-hardening.md` — Read when checking OWASP Top 10 injection, auth, SSRF, or API hardening controls.
- `references/multi-tier-leak-defense.md` — Read when defending Windows host memory, agent runtime, and app outputs against secret leaks.
- `references/skill-and-mcp-supply-chain-audit.md` — Read when auditing untrusted skills, hooks, or MCP server supply chains.
- `references/dev-stack-and-ai.md` — Read when auditing LLM/AI integrations, package stacks, or runtime CVEs.
- `references/windows-os-audit.md` — Read when auditing Windows Defender, BitLocker, HVCI, or OS hardening posture.
- `references/threat-matrix.md` — Read when matching Windows threat indicators of compromise (IoCs).
- `references/threat-intel-sources.md` — Read when checking CISA KEV or live CVE threat-intelligence feeds.
- `scripts/security_scanner.py` — Run when scanning codebases for hardcoded secrets, taint sinks, or insecure patterns.
