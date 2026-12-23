# Exploration workflow

`playwright-cli` runs in a shell, not in the test runner, so the URL comes from the env file by hand: `grep '^APP_URL' env/.env.dev` (or the file named by `ENVIRONMENT`). The command reference is the `playwright-cli` skill.

```bash
playwright-cli open <APP_URL>
playwright-cli snapshot
playwright-cli click <ref>
playwright-cli snapshot
```