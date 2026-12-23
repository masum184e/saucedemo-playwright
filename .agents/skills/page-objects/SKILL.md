---
name: page-objects
description: Use when creating a page object or component under pages/**, adding locators or action methods to one, or registering it as a fixture. 
---

# Page Objects

## Critical

- Explore the live page with `playwright-cli` before writing any locator (`selectors`). If the app is unreachable, stop and say so; never ship placeholder locators.
- Locators are `get` accessors returning `Locator`. The constructor is `constructor(private readonly page: Page)`. Imports come from `@playwright/test`, never from `fixtures/pom/test-options.ts`.
