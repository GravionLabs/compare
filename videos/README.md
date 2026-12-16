# Screen recordings (GravionLabs/skills#1790)

Recorded on 2026-12-16 in a second, separate poimen 0.62.0 on a virtual display (Xvfb 1920x1080, ffmpeg x11grab, 30 fps), each on a fresh copy with the issues #2 (merges at the first try) and #6 (fix round from the red check `red-once`). Skills v6.36.1, workers on Sonnet, reviewers and the lead on Opus. Uncut.

| File | Length | What it shows |
| :-- | :-: | :-- |
| `loop-flow-take1.mp4` | 4:25 | the new loop after Feature skills#1806 (`release/next` at `1d1fd2c`): `deliver-loop 4 6 7`, #7 waits for #4 (`Touches:`), #6 merges after one fix round; the editor tab `Flow: loop` (Open in editor) shows only the running `claude -p` session, between sessions an empty pane |
| `loop.mp4` | 5:07 | `deliver-loop 2 6` in a terminal, the Runs view, a session; #2 merges, #6 merges after one fix round |
| `lead.mp4` | 7:32 | a lead session opens the worker tabs, #2 merges, the fix worker `#6 fix 1`, #6 merges; the confirmation to reuse the worktree of #6 was given in the app |
| `loop-take1-haiku.mp4` | 4:20 | first take with the fast tier on Haiku (the model config was missing): the fix worker of #6 does not add the line `red-once` asks for and hands #6 to a person |
| `lead-take1-unconfirmed.mp4` | 8:00 | first take: nobody confirmed the reuse of the worktree, so the fix worker of #6 never started and the lead failed #6 |

The first seconds of `lead.mp4` and `lead-take1-unconfirmed.mp4` still show the view of the take before. Paths on the owner's machine are visible.
