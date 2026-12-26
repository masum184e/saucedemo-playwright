---
name: debugging
description: Use when a Playwright test fails, flakes or times out or when CI is red and local is green. Not for changing a drifted enum value (see `refactor-values`).
---

# Debugging

## Critical

- **Read the failure output before touching code or env.** None given: ❓ ask, or run the spec once. Missing env file or credential: ⛔ plus ❓, never invented.
- **Never suppress a failure.** No `test.skip` without `// FIXME: <ticket-url>` (`pending <the bug>` until filed) or an approved quarantine, no loosened assertion or schema, no timeout bump, no `try/catch` around `expect`. 
- **Never add `page.waitForTimeout(...)` for timing.** Use a web-first assertion or `page.waitForResponse(...)` in the page-object action.
- **Never ship a fix you could not reproduce** locally or from the CI artifacts.
- **Traces exist only after a retry.** `trace: 'on-first-retry'` with `retries: 0` locally means no trace; run with `--trace on` or use UI Mode.
- **Unresolved flakes**: investigate, propose quarantine for human approval (`references/quarantine.md`).
