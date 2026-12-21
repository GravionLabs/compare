# Comparison: deliver loop and lead in poimen

Three ways to deliver the same six small issues of a test repository, from `ready` to merged, each measured on a fresh copy: time, cost at API prices, GitHub calls. Results: [RESULTS.md](RESULTS.md). How it was measured: [PROCEDURE.md](PROCEDURE.md), one run step by step: [RUN.md](RUN.md). Feature: [GravionLabs/skills#1785](https://github.com/GravionLabs/skills/issues/1785).

## The three ways

**The old loop.** A script (`deliver-loop`, until skills v6.36) that starts an agent session per step, waits for checks and merges. It grew to about 19,600 lines and 26 flags: four limits, four classes of ends, five path lists, manifest parsers, triage, check reruns, a gate before the review. Each rule had a reason, but together they were hard to change and many decided nothing. Over 701 merged issue runs, 431 needed one worker session and none needed more than five. In 12 of 14 repositories GitHub already protected the merge. 0 of 2,389 sessions ran on Copilot.

**The new loop.** Written new and small ([skills#1766](https://github.com/GravionLabs/skills/issues/1766), [ADR 0029](https://github.com/GravionLabs/skills/blob/main/docs/adr/0029-a-small-deliver-loop-three-states-one-budget-github-as-the-only-state.md)), at most 5,000 lines:

- **States:** `ready → working → reviewing → merging → merged`, and from each one `needs you`. GitHub is the only state: a restart reads the issue and its pull request, never an earlier run.
- **Budget:** five worker sessions per issue. Sessions 1–3 run on the issue's tier, 4–5 on `strong`.
- **Review:** the loop writes a short brief itself (criteria, out of scope, diff, checklist). The reviewer reads no skill file. The approval is bound to the reviewed commit.
- **Merge:** the approved commit only, once the required checks are green, one merge at a time. Issues whose `Touches:` lines overlap do not run at the same time.
- Reference: [loop.md](https://github.com/GravionLabs/skills/blob/main/skills/delivery/deliver/references/loop.md); guide: [gravionlabs.github.io/skills](https://gravionlabs.github.io/skills/).

**The lead.** No script: an Opus session in [poimen](https://github.com/GravionLabs/poimen) gets a brief ([lead-brief.md](lead-brief.md)) and coordinates with poimen's MCP tools. It starts an implementer per issue as a tab with its own worktree (`start_agent`), waits for its report (`wait_any`), starts a reviewer at the pushed commit, then fix workers, and merges.
- The lead decides the order and reads every report itself. The rules for leading workers come from the skill `host-poimen`.
- Everything else is in the brief. In normal use it would be refined with skills, for example a lead skill with the review gate and the merge rule, instead of one long text.
- It was the fastest way, but the most expensive: its own session costs about $2.20 per run.

## Results in short

| way | time (median) | cost (median) | GitHub calls |
| :-- | :-: | :-: | :-: |
| old loop | 13.3 min | $2.16 | ~950 |
| new loop, before #1806 | 16.7 min | $3.62 | 377 |
| lead in poimen | 10.5 min | $5.28 | ~86 |
| new loop, short review brief (#1804) | 19.4 min | $2.57 | 392 |
| new loop, merge timing and `Touches:` (#1805) | 13.4 min¹ | $2.27 | 309 |
| partition, dispatcher + one worker (3 runs) | 7.0 min | $2.25 | 144² |

¹ loop-8, without 3.8 min waiting for the reset of a GitHub quota (17.2 min measured, see RESULTS.md).
² partition: the `gh` calls of the worker sessions only; the dispatcher reads with an app token (see RESULTS.md).

Feature [skills#1806](https://github.com/GravionLabs/skills/issues/1806) makes the new loop cheaper (#1804: short review brief) and faster (#1805: merge on one green read, no conflicts from overlapping issues). Details and further runs: [RESULTS.md](RESULTS.md).

## Videos

Screen recordings in a separate poimen, uncut ([videos/README.md](videos/README.md)). GitHub does not play an MP4 of the repository inline: a click opens the file.

- [The new loop](videos/loop.mp4) (5:07): `deliver-loop 2 6`; #6 merges after one fix round.
- [The lead](videos/lead.mp4) (7:32): the lead opens worker tabs, `#6 fix 1`, both merge.
- First takes, with what went wrong: [loop, fast tier on Haiku](videos/loop-take1-haiku.mp4), [lead, unconfirmed worktree](videos/lead-take1-unconfirmed.mp4).

## Repository layout

`issues/` Feature #1 and the six PBIs · `scripts/` copies, runs, cost, archive · `runs/<way>-<n>/` data per run (`github.json` pushed, transcripts local) · branches `<way>-<n>/…` the archived copies.
