# Request Mocking, Network Inspection & Tracing

## 1. Route Interception & Mocking
Mock external APIs or simulate deterministic `4xx`/`5xx`/offline failures before triggering UI actions:
```powershell
playwright-cli route "**/api/orders*" --status=200 --content-type="application/json" --body='{"items":[]}'
playwright-cli route "**/analytics/*" --abort
playwright-cli route-list
playwright-cli unroute "**/api/orders*"
```

## 2. Network & Console Audits
Verify zero `5xx` responses, zero `/favicon.ico` `404` noise, and zero uncaught React/hydration console errors:
```powershell
playwright-cli network
playwright-cli console error
```

## 3. Execution Tracing (`tracing-start` / `tracing-stop`)
Capture DOM snapshots, screenshots, and network waterfalls for flaky-bug post-mortems:
```powershell
playwright-cli tracing-start
playwright-cli goto "https://app.local/checkout"
playwright-cli click e12
playwright-cli tracing-stop
```
Open resulting trace zip via `npx playwright show-trace <trace.zip>`.
