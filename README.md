# Comparison runs — steps of one run

See PROCEDURE.md for the whole comparison (GravionLabs/skills#1785). This file is the checklist of one run
(`<way>`: `old`, `loop` or `lead`; `<n>`: 1, 2, 3; trials as `<way>` with n = 0).

## Before the run

1. GitHub quota: `gh api rate_limit --jq .resources.core` — at least 2000 left, else wait for the reset.
2. Create the copy: `~/gravionlabs-compare/scripts/new-copy <way> <n>`
   → `GravionLabs/compare-<way>-<n>`: start commit (`start-commit`), `main` and `release/next`, ruleset on
   `release/next` (pull request, checks `test` and `red-once`), Feature #1 and the PBIs #2–#7 with ready marks,
   run folder `runs/<way>-<n>/` with a README to fill in.
3. Machine config `~/.config/gravionlabs/deliver.json`: `"sessions": 1` (note the old value, restore it after).
4. Clone the copy where the run works, e.g. `~/compare/<way>-<n>`, and start there.
5. In the shell (or poimen space) of the run:
   `export COMPARE_RUN=<way>-<n>; export PATH="$HOME/gravionlabs-compare/scripts:$PATH"`
   → every `gh` call of the run is logged to `runs/<way>-<n>/gh.log` (time, duration, exit code, arguments;
   no environment, no answer body, secrets redacted).
6. Note the start time, the skills version (`git -C <skills> describe --tags`) and the models in the run's README.

## The run

- `old`:  `node <skills>/skills/delivery/deliver/scripts/deliver-loop-old.mts 2 3 4 5 6 7` (skills version after
  #1772, before #1774).
- `loop`: `deliver-loop 2 3 4 5 6 7`.
- `lead`: a lead session in poimen with `lead-brief.md`, the same text in every run.
- Models: implementer by tier (fast and standard Sonnet, strong Opus), reviewer Opus, lead Opus.
- The PBIs: #2 capitalize, #3 isBlank, #4 greet greeting (first try); #5 formatList (a criterion that is easy to
  miss: blank items are skipped); #6 squish (label `compare:red-once`: the check `red-once` is red at the first run
  of its pull request, the log names the fix); #7 greet trims (same lines as #4: a conflict when both are open).

## After the run

Copy into `runs/<way>-<n>/` right away (Claude Code deletes transcripts after 30 days):

- the transcripts of all sessions of the run (`~/.claude/projects/<dir of the clone and its worktrees>/*.jsonl`),
- the events of the loop (`AGENT_EVENTS_DIR`, else the per-user default),
- the pull requests: `gh pr list -R GravionLabs/compare-<way>-<n> --state all --json number,title,headRefName,createdAt,mergedAt,closedAt,statusCheckRollup > prs.json`,
- fill in the end time and what went wrong in the run's README.

Restore `sessions` of the machine config. Nothing of `runs/` goes into a repository.

## After the evaluation and the recordings

Archive: push the branches of every copy with a prefix into one archive repository, export issues, pull requests,
reviews, comments and check runs as JSON there, then archive or delete the copies (decision of the owner).
