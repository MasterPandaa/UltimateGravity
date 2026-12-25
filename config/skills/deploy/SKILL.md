---
name: deploy
description: "[Safe Production Deployment Protocol] Direct-to-account deployment workflow (Detect -> Plan -> Approve -> Apply -> Verify -> Handover) across Vercel, Supabase, Cloudflare, and Stripe with zero telemetry and mandatory human approval gating. DO NOT USE for CI/CD workflow coding (use antislop-code)."
---

# Deploy — Safe Production Deployment Protocol

Direct-to-account full-stack deployment protocol ensuring zero lock-in, direct infrastructure ownership, and mandatory human confirmation before touching production.

## 1. The 5-Step Deployment Lifecycle
1. **Detect (Infrastructure Audit)**: Scan project files to identify hosting (`vercel.json`, `wrangler.toml`, `package.json`), database (`supabase/migrations`, Prisma/Drizzle), DNS/domains, and integrations (Stripe webhooks, Resend).
2. **Plan (Blueprint Formulation)**: Produce a structured deployment blueprint detailing exact resources, env vars, secret dependencies, cost impact, and rollback steps.
3. **Approve (Mandatory Hard Guardrail §4)**: **HALT** before any production deploy, DNS mutation, or destructive DB migration. Present the blueprint and obtain explicit user confirmation.
4. **Apply (Direct-to-Account Provisioning)**: Execute via authenticated user-owned CLIs/MCPs (`vercel --prod`, `wrangler pages deploy`, `supabase db push`, Stripe webhook setup).
5. **Verify & Handover**: Probe live endpoints (HTTP 200, TLS/SSL, DB health, webhook handshake) and write `INFRASTRUCTURE.md` at project root documenting resource IDs and maintenance commands.

## 2. Invariants & Guardrails
- **Zero Secret Leakage**: Never log, print, or commit plaintext API keys or service tokens.
- **Double-Confirmation Gate**: Production deploys and DNS changes require explicit human consent (`GEMINI.md` §4).
- **No Third-Party Intermediaries**: Deploy strictly to user-owned provider accounts.

## References (1-Hop)
- `references/deployment-blueprint.md` — Read when drafting `deployment-blueprint.md`, running the post-deploy verification rubric, or writing `INFRASTRUCTURE.md`.
