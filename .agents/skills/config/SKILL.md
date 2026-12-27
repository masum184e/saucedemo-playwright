---
name: config
description: Use when adding an environment variable, a config property, an environment file or a utility-service URL, or when a test, fixture or helper needs APP_URL,  APP_EMAIL, APP_PASSWORD or UTILITY_URL. Not for endpoint paths and routes (see `enums`).
---

# Configuration

## Critical

- URLs, credentials and other environment-driven values come from `process.env.*`, backed by `.env.${ENVIRONMENT}` (default `.env.dev`), never from a literal in code.
  ```typescript
  // CORRECT
  baseUrl: process.env.API_URL,
  // WRONG
  baseUrl: 'https://api.example.com',
  ```
- Endpoint paths, routes and storage-state paths are enums (`enums`), never config properties or env vars.
- Every env var the scaffold reads is declared in `.env.example` with a safe placeholder (no real domain, token or password); 
- A config property exists only for a URL or infrastructure setting worth a documented surface: app values in `config/app.ts`, utility services in `config/util/util.ts`, each with a JSDoc line naming its env var; credentials stay env-only.
- Only `.env.example` is tracked; a real env file is never committed.
- `ENVIRONMENT` and `CI` are shell variables, never written to an env file.

## Procedure

1. Classify the value:
   - URL or infrastructure setting → env var (plus a config property).
   - Credential → env var only.
   - path or message → `enums`;
   - Timeout, retries, workers → `playwright.config.ts`.
2. Add the key to `.env.example` under its comment group, then to the local `.env.<name>` file.
3. For a URL or infrastructure setting, add the property to `config/app.ts` or `config/util/util.ts` with its JSDoc line.
4. Run with `ENVIRONMENT=<name> npx playwright test <file>`; a missing env file loads nothing and leaves every value `undefined`, so confirm the value before blaming the test.

## References

- None. The live instances are `env/.env.example`, `config/app.ts` (`appConfig`), `config/util/util.ts` (`utilityConfig`) and the `dotenv` block at the top of `playwright.config.ts`.
