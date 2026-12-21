---
name: enums
description: Use when adding or extending a constant
---

# Enums

## Critical

- A TypeScript `enum`, never an `as const` object: PascalCase name, SCREAMING_SNAKE_CASE members, the value exactly as the app uses it (case, punctuation, whitespace).

    ```typescript
    // CORRECT
    export enum ApiEndpoints {
        LOGIN = '/users/login',
    }
    // WRONG
    export const API_ENDPOINTS = { login: '/users/Login' } as const;
    ```
- Any app-defined string used in more than one place (endpoint path, UI message, role, route, storage-state path) lives in an enum and is imported; `ApiEndpoints` members are the only source of endpoint paths.
- App-specific enums in `enums/{area}/*.ts`, cross-app constants in `enums/util/*.ts`; extend an existing enum before creating a file, never a new top-level folder.
- Every enum declaration carries a JSDoc line naming what it groups.
