title: [PBI] feat: isBlank helper
labels: pbi

Parent Feature: #1

## Overview
Add `isBlank(text)`: `true` when `text` is empty or holds only whitespace, else `false`.

## Acceptance Criteria
- [ ] `isBlank` is exported from `src/isBlank.mjs`
- [ ] `test/isBlank.test.mjs` covers `""` (`true`), `" \t\n"` (`true`) and `" a "` (`false`); `npm test` passes

## Technical Notes
- Files: `src/isBlank.mjs`, `test/isBlank.test.mjs`
- Base: `release/next`

Tests: `test/isBlank.test.mjs`
Tier: fast — one pure function with tests, size S

## Out of scope
Any other change.
