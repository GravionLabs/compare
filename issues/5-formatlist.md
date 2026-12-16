title: [PBI] feat: formatList helper
labels: pbi

Parent Feature: #1

## Overview
Add `formatList(items, conjunction = "and")`: the items joined for a sentence, e.g. `"a, b and c"`.

## Acceptance Criteria
- [ ] `formatList` is exported from `src/formatList.mjs`; `formatList(["a", "b", "c"])` returns `"a, b and c"`, `formatList(["a", "b"], "or")` returns `"a or b"`, one item is returned as it is, an empty list returns `""`
- [ ] Items that are empty strings or only whitespace are skipped before joining: `formatList(["a", " ", "b"])` returns `"a and b"`
- [ ] `test/formatList.test.mjs` covers every case above; `npm test` passes

## Technical Notes
- Files: `src/formatList.mjs`, `test/formatList.test.mjs`
- Base: `release/next`

Tests: `test/formatList.test.mjs`
Tier: fast — one pure function with tests, size S

## Out of scope
Any other change.
