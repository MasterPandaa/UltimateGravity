# Test Anti-Pattern Detection & Remediation Checklist

> Actionable detection checklist only (omit generic testing theory).

## 1. Fast Static Discovery Scans (`rg`)
- **Flaky async waits**: `sleep|waitForTimeout|setTimeout|setInterval` inside `*.{test,spec}.*`.
- **Disabled / focused suites**: `\.only\(|\.skip\(|fdescribe|fit\(|xdescribe|xit`.
- **Shared mutable state**: `beforeAll|afterAll` mutating module-level fixtures across test cases.
- **Over-mocking**: `jest\.mock|vi\.mock|mock\(|stub\(` mocking pure domain functions instead of external I/O boundaries.

## 2. Deterministic Remediation Rules
- **Flaky Timing -> Observable Conditions**: Replace arbitrary sleeps with condition-based polling (`expect.poll`, Playwright web-first assertions, fake timers `vi.useFakeTimers()`).
- **Order Dependencies -> Isolated Factories**: Generate fresh per-test fixtures (`beforeEach` or inline factories) and reset mocks/DB transactions between cases.
- **Brittle Selectors -> Accessible Locators**: Replace CSS/DOM chains (`div > ul > li:nth-child(3)`) with `getByRole`, `getByLabel`, or explicit `data-testid`.
- **Implementation Coupling -> Observable Contracts**: Assert return values, DOM state, or HTTP/DB outcomes rather than private fields or call counts on internal helpers.
- **Weakened Assertions (Hard Ban)**: Never delete failing assertions, skip broken cases, or inflate timeouts to force green CI; fix the underlying race or contract bug.
- **Resource Leaks**: Close open DB pools, servers, timers, and streams in `afterEach` so test runners exit cleanly without `--forceExit`.
