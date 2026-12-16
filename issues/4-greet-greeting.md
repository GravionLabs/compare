title: [PBI] feat: greet takes a greeting
labels: pbi

Parent Feature: #1

## Overview
`greet(name, greeting = "Hello")` in `src/greet.mjs`: the greeting word can be chosen.

## Acceptance Criteria
- [ ] `greet("Ada")` still returns `"Hello, Ada!"`; `greet("Ada", "Hi")` returns `"Hi, Ada!"`
- [ ] `test/greet.test.mjs` covers both; `npm test` passes

## Technical Notes
- Files: `src/greet.mjs`, `test/greet.test.mjs`
- Base: `release/next`

Tests: `test/greet.test.mjs`
Tier: fast — one pure function with tests, size S

## Out of scope
Any other change.
