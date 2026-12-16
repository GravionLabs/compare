# Comparison of the deliver loop and a lead session in poimen — procedure

Feature: GravionLabs/skills#1785. Status of this summary: 2026-12-16.

## Question

How do time and cost per merged issue compare when a script coordinates the work (the deliver loop) and when an agent coordinates it (a lead session in poimen with `start_agent`, `wait_any`, `prompt_agent`)? A single run per way says little, because agents vary from run to run. So every way is measured three times, on the same issues, under the same conditions, and the result is shown in one documentation video.

## The three ways

| Way | Coordinator | Measured in | When |
|---|---|---|---|
| `old` | the old loop, `scripts/deliver-loop-old.mts` (events `deliver@2`) | skills#1794 | one batch with the other ways, after #1773, **before #1774** |
| `loop` | the new loop, `deliver-loop` (events `deliver@3`) | skills#1787 | same batch |
| `lead` | a lead session in poimen that starts implementer and reviewer workers | skills#1787 | same batch |

One difference stays on purpose: in poimen the implementer keeps its session for a fix round, while the loop starts a new session.

## Steps and issues

```
#1786 setup ──► trials old-0, loop-0, lead-0 ──► one batch: old, loop, lead × 3 (+ recordings #1790)
                                                   └──► #1774 deletes old loop
                                                   └──► #1788 evaluation ──► #1789 replay (MP4)
                                                                    all ──► documentation video (#1785)
```

### 1. Setup — skills#1786

**Why one repository per run, not one repository with a branch per run.** One public repository with a base branch
per run (`run/loop-1`, `run/old-2` …) would also work and is simpler: one repository to create and to archive. It
was rejected (owner, 2026-12-16) because the runs would see each other: from the fourth run on, the repository
already holds merged pull requests that implement exactly the same helpers, with their diffs, review comments and
branches. An implementer that runs `gh pr list --state all` or looks at the branches could copy a solution, and a
reviewer could lean on earlier comments. Later runs, and so the ways that run later, would get an advantage, and
their times would no longer be comparable. Branches can be deleted after a run, merged pull requests cannot. A
fresh repository per run keeps every run blind to the others; the cost is creating and archiving more
repositories, which the scripts do.

- **A fresh public copy per run.** A script creates `GravionLabs/compare-<way>-<n>` from one fixed start commit of `GravionLabs/delivery-sandbox` (recorded in `~/gravionlabs-compare/start-commit`), with `main` and `release/next`, the same CI, `.agents/config.json` and a ruleset on `release/next` that requires a pull request and the CI check. The copies are public because CI of a private copy does not run. There is no reset: every run gets a new copy, so the issue numbers are the same each time and no force push is needed.
- **Six issues with ready marks,** created by the same script from texts in `~/gravionlabs-compare/issues/`, in a fixed order:
  1. three that should merge at the first try,
  2. one with a criterion that is easy to miss,
  3. one that turns CI red although `npm test` passes (check `red-once`: red at the first run of its pull request, by the label `compare:red-once`; the log names the fix),
  4. two that change the same lines (a conflict).
- **A `gh` wrapper** first in `PATH` (`~/gravionlabs-compare/scripts/gh`) logs time, exit code and arguments of every call of the loop to `runs/<way>-<n>/gh.log`, never a token, an environment variable or an answer body. The lead needs no wrapper: its calls are in its transcript. (The new loop also counts its calls in its events since #1792; the wrapper stays for the old loop and for the timing.)
- **Test copy** `GravionLabs/compare-test-1` proves the setup: CI green on the start commit, the six issues pass `ready-mark.mts verify`, the wrapper writes a line per call.

### 2. Measured runs — skills#1794 (old) and skills#1787 (loop, lead)

- First **one trial run per way**: every number below must be readable from its data, otherwise the gap is closed before the measured runs.
- Then **three measured runs per way** in one batch with the same skills version; the ways alternate. Each run starts from a new copy.
- **Same conditions** in every run:
  - one fixed skills version per series,
  - `sessions: 1` in the machine config (`$XDG_CONFIG_HOME/gravionlabs/deliver.json`),
  - models per role as in the delivery of #1766: implementer by tier (fast and standard: Sonnet, strong: Opus), reviewer Opus, lead Opus; no second series with a Sonnet lead,
  - the same budget of worker sessions,
  - the default effort of the harness on every side.
- The lead gets a general version of the lead brief used for #1766, without owner approvals, the same text in every run: `~/gravionlabs-compare/lead-brief.md`.
- Each run is one session of the owner, on the owner's machine with poimen.

### 3. Raw data — after every run

Copied to `~/gravionlabs-compare/runs/<way>-<n>/` (`<way>`: `old`, `loop` or `lead`):

- the transcripts of all sessions of the run (found by working directory; for the loops also by the session ids in the events),
- the events of the loop,
- `gh.log`,
- the pull requests with `mergedAt` and their check runs,
- a `README.md`: skills version, start commit, models, start and end time, defects seen.

Nothing of the raw data goes into a repository: transcripts and logs can hold tokens, mail addresses and account names. Claude Code deletes old transcripts after 30 days, so they are copied right after the run.

### 4. Evaluation — skills#1788

A script reads the run folders and writes one data file:

- per issue and run: time from run start to `mergedAt`, split into agents at work, waiting for CI and coordination,
- tokens and USD per role (implementer, reviewer, coordinator), read the same way for every way; USD is tokens times list price, a measure, not the bill,
- fix rounds, failed issues and questions to a person,
- every call with time and lane (coordinator, implementer, reviewer, CI) for the replay,
- medians over the runs of each way.

Only this evaluated data file goes into a repository.

### 5. Replay — skills#1789

An HTML page plays the data back: the ways side by side on one clock, time-lapse of 60 to 90 seconds, one lane each for coordinator, implementer, reviewer and CI, a running clock and cost counter per side, the medians at the end. Headless Chromium and `ffmpeg` record it to MP4.

### 6. Screen recordings — skills#1790

Two recordings on the same two issues (one merges at the first try, one needs a fix round), in a run of their own, never in a measured one:

- with the loop: terminal with `deliver-loop <nr>…`, the Runs view and a session transcript,
- without the loop: the lead session, worker tabs opening, a fix round, the merge, the worktree being cleaned up.

Recorded in a separate poimen on a virtual display (`Xvfb` 1920x1080, `ffmpeg` with `x11grab`); the uncut files are kept. Fallback: the GNOME screen recorder on the normal poimen with other spaces hidden. Every recording is checked for tokens, mail addresses, account names and private repository names.

### 7. Documentation video — skills#1785

One video in three chapters from the replay and the recordings. Whether it is published is the owner's decision after reviewing the recordings.

### 8. Afterwards

After the evaluation and the recordings the copies `GravionLabs/compare-*` are archived into one repository: the branches of every copy are pushed there with a prefix (`loop-1/…`), and issues, pull requests, reviews, comments and check runs are exported as JSON (`runs/<way>-<n>/github.json`); pull requests cannot be transferred. Then the owner archives or deletes the copies. Changes to the loop or to poimen found by the comparison each become an issue of their own.

## Numbers measured

- time from start to merge per issue (agents at work, waiting for CI, coordination),
- tokens and USD per role,
- fix rounds, failed issues, questions to a person,
- GitHub calls per issue.

## Open points (2026-12-16)

- #1786: refined and ready.
- #1794 and #1787: text changed to "a new copy per run" (2026-12-16); ready again.
- #1788, #1789, #1790: need refinement (#1788: where the script lives; #1790: login in the separate `HOME` of the recording poimen).
- All three ways run in one batch with the same skills version before #1774 (owner, 2026-12-16); #1774 waits for #1794 and #1787.

## Folder layout

```
~/gravionlabs-compare/
  PROCEDURE.md        this summary
  README.md           steps of one run (#1786)
  start-commit        start commit of delivery-sandbox
  lead-brief.md       brief of the lead, same in every run (#1787)
  issues/             Feature #1 and the six PBIs #2-#7, labels.tsv
  start/              git repository with the start commit
  scripts/            new-copy, gh (logging wrapper)
  runs/<way>-<n>/     raw data per run
```
