---
name: common-tasks
description: Use when the user wants a prompt template ("give me a prompt for X", "how do I add a page object, test, factory, fixture or component") or the post-codegen verification checklist. 
---

# Common Tasks

## Critical

- **Resolve `{area}` before filling any template.** Run the row's `ls` and substitute the real folder name; never guess it.
- **Templates are starters.** The leaf skill in the row owns the rules; load it and follow it end to end instead of restating its rules in the prompt.
- **Walk `references/verification-checklist.md` after generating**, also when routing skipped this skill and went straight to a leaf skill.


## References

- `references/verification-checklist.md`: after every generated artifact.
- `references/templates/page-objects.md`: page object with or without exploration, add locators, add an action method.
- `references/templates/components.md`: reusable component.
- `references/templates/fixtures.md`: page-object fixture, helper fixture, fixture category.
