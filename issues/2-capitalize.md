title: [PBI] feat: capitalize helper
labels: pbi

Parent Feature: #1

## Overview
Add `capitalize(text)`: `text` with its first character in upper case, the rest unchanged.

## Acceptance Criteria
- [ ] `capitalize` is exported from `src/capitalize.mjs`; an empty text is returned unchanged
- [ ] `test/capitalize.test.mjs` covers `capitalize("hello world")` (`"Hello world"`), `capitalize("éclair")` (`"Éclair"`) and the empty text; `npm test` passes

## Technical Notes
- Files: `src/capitalize.mjs`, `test/capitalize.test.mjs`
- Base: `release/next`

Tests: `test/capitalize.test.mjs`
Tier: fast — one pure function with tests, size S

## Out of scope
Any other change.
