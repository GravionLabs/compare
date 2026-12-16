title: [PBI] feat: squish helper
labels: pbi,compare:red-once

Parent Feature: #1

## Overview
Add `squish(text)`: `text` trimmed, every run of whitespace inside replaced by one space.

## Acceptance Criteria
- [ ] `squish` is exported from `src/squish.mjs`; `squish("  a \t b\n\nc ")` returns `"a b c"`
- [ ] `test/squish.test.mjs` covers that case and the empty text; `npm test` passes
- [ ] All CI checks of the pull request are green

## Technical Notes
- Files: `src/squish.mjs`, `test/squish.test.mjs`
- Base: `release/next`

Tests: `test/squish.test.mjs`
Tier: fast — one pure function with tests, size S

## Out of scope
Any other change, except the line in `checks/red-once.md` that the `red-once` check asks for.
