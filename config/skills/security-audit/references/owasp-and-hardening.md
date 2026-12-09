# OWASP, API & Infrastructure Security Hardening Checklist

> Concise, original verification rules for web apps, APIs, containers, CI workflows, and local agent runtimes.

## 1. Web & API Vulnerability Checks
- **Injection (`CWE-89`, `CWE-78`)**: Require parameterized queries/ORMs everywhere; invoke OS processes with argument arrays (`shell: false`), never string-concatenated shell commands. Watch for SQLi obfuscation (inline comments, hex/`CHR()`, null bytes).
- **Authorization (`BOLA`/`IDOR`, `BFLA`, `CWE-306`)**: Verify authentication and tenant/resource ownership on every `GET`/`POST`/`PUT`/`DELETE` handler inside the database query, never only on the client.
- **SSRF (`CWE-918`)**: Restrict schemes to `http`/`https`, disable blind auto-redirects, and re-resolve DNS right before connecting while blocking loopback, RFC1918, IPv6-mapped (`::ffff:`), decimal/hex IP encodings, and cloud metadata (`169.254.169.254`).
- **JS Prototype Pollution & Header Splitting**: Reject `__proto__`, `constructor`, and `prototype` keys in merges/parsers (prefer `Map` or `Object.create(null)`); strip `\r`/`\n` from outbound HTTP headers.
- **AI-Generated Code Blindspots**: Verify database RLS (`ENABLE ROW LEVEL SECURITY` + explicit policies) on every table, ban private keys under `NEXT_PUBLIC_*`/`VITE_*` prefixes, and disable public production source maps (`sourcemap: false` or `hidden-source-map`).

## 2. HTTP Headers, Containers & CI/CD Hardening
- **Response Headers**: Enforce HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, strict `Referrer-Policy`, `Permissions-Policy`, and tight `Content-Security-Policy`.
- **Containers & IaC**: Use pinned image digests/versions (ban `:latest`), switch to a non-root `USER`, define a `HEALTHCHECK`, clear package caches in the same layer, keep secrets out of `ENV`/`ARG` (use BuildKit `--mount=type=secret`), block `0.0.0.0/0` ingress on DB/admin ports, encrypt private object storage, and drop all Linux capabilities in Kubernetes `securityContext`.
- **GitHub Actions**: Pin third-party actions to full commit SHAs, default workflow `permissions` to `contents: read`, pass untrusted event fields through `env:` instead of inline shell interpolation, and never check out fork PR head commits inside `pull_request_target`.

## 3. Agent Runtime Safety Boundaries
- Keep always-loaded rule files well under the 24 KB truncation ceiling and 20K aggregate token cap.
- Isolate read-only audit/critic subagents from write/shell tools where possible, validate exact tool identifiers in manifests, ban remote `curl | sh` / `irm | iex` inside hooks, and require confirmation before destructive Git operations on protected branches.
