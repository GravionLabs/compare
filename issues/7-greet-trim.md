title: [PBI] feat: greet trims the name
labels: pbi

Parent Feature: #1

## Overview
`greet` in `src/greet.mjs` trims whitespace around the name before it greets.

## Acceptance Criteria
- [ ] `greet("  Ada ")` returns `"Hello, Ada!"`; `greet("Ada")` is unchanged
- [ ] `test/greet.test.mjs` covers both; `npm test` passes

## Technical Notes
- Files: `src/greet.mjs`, `test/greet.test.mjs`
- Base: `release/next`

Tests: `test/greet.test.mjs`
Tier: fast — one pure function with tests, size S

## Out of scope
Any other change.
