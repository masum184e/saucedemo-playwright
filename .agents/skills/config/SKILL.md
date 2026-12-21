---
name: config
description: Use when adding an environment variable
------
# Configuration

## Critical

- URLs, credentials and other environment-driven values come from `process.env.*`, backed by `.env.${ENVIRONMENT}` (default `.env.dev`), never from a literal in code.
  ```typescript
  // CORRECT
  baseUrl: process.env.API_URL,
  // WRONG
  baseUrl: 'https://api.example.com',
  ```