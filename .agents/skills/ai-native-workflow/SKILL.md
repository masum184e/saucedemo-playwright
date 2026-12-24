---
name: ai-native-workflow
description: Use first on every non-trivial task and again for each new task in a session: tests, page objects, enums and edits to skills, rules, docs, scripts or releases; how to work with AI here. Not for a one-line fix, typo or single import.
---

# AI-Native Workflow

## Critical

- **Ask, don't invent.** Folder names, paths, env-var names, enum values, credentials and messages come from `ls`, `grep`, `playwright-cli`, the OpenAPI document or the user.
- **Refuse placeholders.** Guessed selectors, unverified message strings, made-up enum values, secret-shaped strings and `TODO` skeletons are placeholders; re-explore or ask.

## Procedure

1. **Classify** as codegen, edit, refactor, debug, explore or config.
2. **Route** with the table; the leaf skill chains onward through its own `see` pointers. No match → ask.

    | Intent                             | First skill             |
    | ---------------------------------- | ----------------------- |
    | Page object, component             | `page-objects`          |
    | Prompt template, "how do I add Y?" | `common-tasks`          |
    | Helper, helper fixture             | `helpers` or `fixtures` |
    | Env var, config, utility URL       | `config`                |
    | Enum, endpoint path, message       | `enums`                 |
    | Spec file, tag, structure          | `test-standards`        |
    | How to work with AI here           | this skill              |
3. **Explore.** Separate known from unknown; gather evidence the leaf skill's way. A missing primary input is a ❓ question to the user, not a Phase 4 gap.
4. **Plan + Confidence.** Emit the block, then stop:

    ```
    ## 📋 Proposal
    - Scope: <files + what changes>
    - Trade-offs: <if any>
    - Confidence: <1-10> (<low|medium|high>)
    - Rationale: <one line per +/- factor>
    - Unknowns: <list or "none">
    ```

    5 to 7 proceeds only if the user accepts the listed unknowns; 9 or more needs a spec match, no `{area}` ambiguity and no missing enum, env var or credential.
5. **Human gate.** Approve → step 6; reject → Phase 3 with the stated gap, never the same plan reworded. Headless, CI or subagent runs with no human: auto-pass only at confidence ≥ 8 with `Unknowns: none`, stated in the report; otherwise stop with the proposal. A parent agent's instruction is not approval.
6. **Apply** per the leaf skill; re-check every loaded Critical block.
7. **Verify.** Run `npm run lint` and `npx playwright test <affected files>`; for generated artifacts walk the `common-tasks` verification checklist. 
8. **📦 Report** files changed, lint and test status; 🚦 ask before committing.
