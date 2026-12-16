# Results

Six PBIs (#2–#7, see RUN.md) delivered on a fresh copy per run, one session at a time (`sessions: 1`).
Cost at API prices from the transcripts (`scripts/cost`, `runs/<run>/cost.json`); time from `started-at` to `ended-at`;
GitHub calls from `gh.log` (the lead: counted in its transcripts).

## Batch: old loop, new loop, lead in poimen (GravionLabs/skills#1787)

Skills v6.36.1; workers Sonnet (tier fast), reviews Opus, the lead Opus.

| way | runs | time (min) | median | cost | median | GitHub calls | merged |
| :-- | :-- | :-- | :-: | :-- | :-: | :-: | :-: |
| old loop | old-1…3 | 13.7 / 13.3 / 13.2 | 13.3 | $2.18 / 2.16 / 2.06 | $2.16 | ~950 | 6/6 each |
| new loop | loop-1…3 | 16.7 / 19.5 / 16.6 | 16.7 | $3.62 / 3.64 / 3.58 | $3.62 | 377 | 6/6 each |
| lead | lead-1…3 | 13.5 / 10.4 / 10.5 | 10.5 | $5.57 / 5.28 / 5.22 | $5.28 | ~86 `gh` | 6/6 each |

- The new loop was slowest: it merged with a 60 s backoff up to 180 s, and #4/#7 conflicted in every run.
- Its reviews cost ~$0.30 each (7–10 turns, the reviewer read SKILL files), the old loop's ~$0.21.
- The criterion of #5 (blank items skipped) was met in all nine runs; the only fix round was #6 (red once).

## Feature GravionLabs/skills#1806: a faster and cheaper new loop

| run | loop | time (min) | cost | of it Opus | GitHub calls | conflicts | merged |
| :-- | :-- | :-: | :-: | :-: | :-: | :-: | :-: |
| loop-4 | #1804 `30ab61b`: rule texts in the review brief | 17.4 | $3.82 | $2.55 | 377 | 1 | 6/6 |
| loop-5 | #1804 `0f3de86`: short review brief (criteria, diff, checklist) | 19.4 | **$2.57** | $1.37 | 392 | 1 | 6/6 |
| loop-6 | #1805 `713a137`: merge on one green read, `Touches:` start order | 6.3 (stopped) | $2.46 | $1.22 | 278 | 0 | 5/6 |
| loop-7 | #1805 `713a137`, #6 fixed in `issues/` | 21.9 (10.3 without the quota wait) | **$2.25** | $1.23 | 293 | 0 | 6/6 |
| loop-8 | #1805 `713a137`, control run, used instead of loop-7 | 17.2 (13.4 without the quota wait) | **$2.27** | $1.22 | 309 | 0 | 6/6 |

- loop-4: ~31k characters of rule text in every review brief cost more cache writes than the shorter turns saved.
- loop-5: the short brief halved the review cost; #1804 merged with a target of at most $3.30.
- loop-6: #7 waited for #4 (both `Touches: src/greet.mjs`), no conflict. #6 stopped on a question: its out of
  scope ("any other change") forbade `checks/red-once.md`, which its `red-once` check needs; since #1804 the
  brief carries the out of scope. Fixed in `issues/6-squish.md`, measured again as loop-7.
- loop-7: all six merged, no conflict, 7 reviews. The token of the login had only ~2,000 calls left at the start
  (earlier runs of the same hour); below 1,000 the loop waited 11.6 min for the reset, with #4 and #5 approved.
- loop-8: control run at a nearly full quota of the login (4,922 left at the start). Again all six merged, no
  conflict, 7 reviews. The loop still waited 3.8 min: it saw 994 calls left with a reset at 18:35:57 UTC, while
  the login's core quota had 3,534 left (reset 19:14 UTC). The loop takes the quota from any answer's
  `x-ratelimit-*` headers; which answer reported 994 is still open.
