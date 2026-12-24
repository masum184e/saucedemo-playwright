---
name: helpers
description: Use when adding a reusable plain function under helpers/**, wiring the auth bootstrap in tests/{area}/*.setup.ts, or deciding whether reusable code is a helper or a fixture. Not for fixtures with a setup/use/teardown lifecycle (see `fixtures`)
---

# Helpers

## Critical

- App-specific helpers live in `helpers/{area}/`, generic utilities in `helpers/util/`; extend the existing file of the same domain before creating one, never a new top-level folder.
