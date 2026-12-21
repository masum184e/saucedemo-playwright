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