---
name: refactor-values
description: Use before changing an existing enum member's value or key under enums/**. Not for adding a new enum or member (see `enums`) 
---

# Refactor Values

## Critical

- **Before any edit, find all consumers.** Search the enum key (`Messages.LOGIN_ERROR`) and the raw string value (`'Invalid email or password'`) across the whole repository; a consumer that bypassed the enum does not follow it.
- **Every consumer changes in the same commit** as the enum member or static entry; no state where the value moved and a consumer still holds the old one.
- **`npx tsc --noEmit`, `npx eslint .` and the affected tests pass before the refactor is done.**
- **No blind find-and-replace.** Inspect every match; hits include `.md` docs and skills, comments and case variants.
