# Fixture templates

Prompt templates for page-object fixtures, helper (setup and teardown) fixtures and new fixture categories. `fixtures` owns registration and lifecycle, `helpers` the plain-function side.

## Add a page-object fixture

```
Register [PAGE OBJECT] as the fixture [fixtureName] in fixtures/pom/page-object-fixture.ts, following the existing entries and the fixtures skill.
```

## Add a fixture category

```
Create the fixture category [category] at fixtures/[category]/[name]-fixture.ts for [PURPOSE], export its types and merge it into fixtures/pom/test-options.ts per the fixtures skill.
```
