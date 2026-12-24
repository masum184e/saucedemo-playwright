---
name: test-standards
description: Use when creating or editing a spec file under tests/**, choosing a test type or tag, writing a data-driven loop, or wiring cleanup for a state-mutating test.
---

# Test Standards

## Critical

- Import `test` and `expect` from `fixtures/pom/test-options.ts`, never from `@playwright/test`.
- Each test has **exactly one** tag from `@smoke`, `@sanity`, `@regression`, `@e2e`, `@destructive`. Never `@functional`, never a tag array, never a tag on `test.describe()`.

    ```typescript
    // CORRECT
    test('should login', { tag: '@smoke' }, async ({ appPage }) => {});
    // WRONG
    test('should login', { tag: ['@smoke', '@e2e'] }, async () => {});
    ```
- `@destructive` is the heaviest tag and always wins, but only for shared/global state (locale, permissions, roles, guest access, feature flags, global settings, shared seed data). A test that creates and removes only its own data keeps its importance tag.
- Web-first assertions only: `await expect(locator).toBeVisible()`, `.toHaveText()`, `.toHaveCount()`. Never `page.waitForTimeout()`.

    ```typescript
    // CORRECT
    await expect(appPage.username).toBeVisible();
    // WRONG
    await page.waitForTimeout(1000);
    ```
- Tests **must be independent**: no ordering, no shared mutable state. Setup goes in `test.beforeEach()` or a fixture.
- Never commit explore-only or debug specs (`console.log(await page.content())`, probes).
- After adding or modifying a spec, run `npx playwright test <file>` and **confirm zero failures** before reporting done.

## Procedure

1. Classify: functional (`tests/{area}/functional/`), E2E (`tests/{area}/e2e/`) or setup (`tests/{area}/*.setup.ts`). Run `ls tests/` to resolve `{area}`.
2. Tag the test; when unsure which importance tag applies, read `references/tags.md`.
3. Run `npx playwright test <file>` and `npm run lint`.


## References

- `references/spec-patterns.md`: skeletons for a functional, data-driven, E2E and setup spec.
- `references/tags.md`: what each tag covers, how each suite runs, the three tagging mistakes.
