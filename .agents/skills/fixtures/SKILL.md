---
name: fixtures
description: Use when registering a page object as a fixture, adding a setup/teardown fixture, adding a new fixture category, or deciding whether reusable code is a fixture or a plain helper. Not for the page-object class itself (see `page-objects`) or plain functions (see `helpers`).
---

# Fixtures

## Critical

- Tests receive page objects through fixtures. `new AppPage(page)` inside a spec is forbidden.
- Spec files import `test` and `expect` from `fixtures/pom/test-options.ts`, never from `@playwright/test`.
- Page-object fixtures live in `fixtures/pom/page-object-fixture.ts`, lifecycle fixtures in `fixtures/helper/helper-fixture.ts`, functions without a lifecycle in `helpers/` (`helpers`). No per-page fixture files.
- Every fixture is typed in `FrameworkFixtures` or `HelperFixtures`.
- A new fixture category gets its own `fixtures/<category>/<name>-fixture.ts` and is merged into `fixtures/pom/test-options.ts` with `mergeTests()`.

## Procedure

1. Classify the need. Existing fixtures are the type literals `FrameworkFixtures`, and `HelperFixtures`.

    | Need                                                 | Home                                                 |
    | ---------------------------------------------------- | ---------------------------------------------------- |
    | Page object injected into tests                      | extend `fixtures/pom/page-object-fixture.ts`         |
    | Recurring API setup/teardown with guaranteed cleanup | extend `fixtures/helper/helper-fixture.ts`           |
    | Reusable function with no lifecycle                  | `helpers/` (`helpers`)                               |
    | Something else that needs `page` or `request` via DI | new category: own file, merged with `mergeTests()`   |

    None of the rows fit → ask.

    2. Page object: add the property to `FrameworkFixtures` and the body `async ({ page }, use) => { await use(new X(page)); }`, shaped like `appPage` in the real file. No `mergeTests` change.
    3. Run `npx tsc --noEmit`, then the spec that consumes the fixture.
