# Test Generation, `run-code` & Attribute Inspection

## 1. Generating Maintainable Playwright Tests
Explore interactively with `snapshot` + `@ref` first, verify the state transition succeeds, then translate the exact sequence into semantic Playwright locators (`getByRole`, `getByLabel`, `getByTestId`) rather than brittle DOM paths or fixed sleeps:
```powershell
# Inspect real accessible attributes before writing locators
playwright-cli eval "el => ({ role: el.getAttribute('role'), testid: el.getAttribute('data-testid'), aria: el.getAttribute('aria-label') })" e5
```

## 2. Running Custom Playwright Snippets (`run-code`)
Use `run-code` when multi-step Playwright API logic (custom waits, `expect` assertions, file download verification) is cleaner than chaining individual CLI calls:
```powershell
playwright-cli run-code "async page => { await page.getByRole('button', { name: 'Save' }).click(); await page.getByText('Saved').waitFor(); }"
```

## 3. Verification Rules
- Always verify generated `.spec.ts` files via `npx playwright test <file>` after creation.
- Pair UI tests with unit tests for pure business logic and assert all 4 UI states (`Loading`, `Empty`, `Error`, `Success`).
