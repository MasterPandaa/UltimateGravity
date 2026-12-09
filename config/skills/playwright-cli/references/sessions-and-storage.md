# Sessions, Auth State & Browser Storage

## 1. Named & Persistent Sessions
Isolate parallel auth roles or workflows using `-s=<session>` (prefer sequential runs on 8GB RAM):
```powershell
playwright-cli -s=admin open "https://app.local/login" --persistent
playwright-cli -s=admin snapshot
playwright-cli -s=admin close
playwright-cli list
playwright-cli close-all
playwright-cli kill-all
```

## 2. Save & Restore Authentication (`state-save` / `state-load`)
Capture cookies + localStorage once after login, then reuse across runs without re-authenticating:
```powershell
playwright-cli state-save .\auth-state.json
playwright-cli open "https://app.local/dashboard"
playwright-cli state-load .\auth-state.json
```

## 3. Cookies & Web Storage Commands
- **Cookies**: `cookie-list [--domain=...]`, `cookie-get <name>`, `cookie-set <name> <val> [--httpOnly] [--secure] [--sameSite=Lax]`, `cookie-delete <name>`, `cookie-clear`.
- **localStorage / sessionStorage**: `localstorage-list`, `localstorage-get <key>`, `localstorage-set <key> <val>`, `localstorage-clear` (same pattern for `sessionstorage-*`).
- **Security Hygiene**: Never commit exported `auth-state.json` or paste session cookie values into documentation or git.
