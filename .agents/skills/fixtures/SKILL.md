---
name: fixtures
description: Use when registering a page object as a fixture, adding a setup/teardown fixture, adding a new fixture category, or deciding whether reusable code is a fixture or a plain helper. Not for the page-object class itself (see `page-objects`) or plain functions (see `helpers`).
---

# Fixtures

## Critical

- Tests receive page objects through fixtures. `new AppPage(page)` inside a spec is forbidden.
