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