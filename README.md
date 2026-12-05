[![make.fun · u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/riniprinces/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c-entry/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/riniprinces/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c-entry/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

# The Pettiest Line a Program Ever Delivered

One line, 100 characters, about the pettiest thing a piece of software has ever done to a person: the "Remind me later" button slides aside at the exact moment you click it, and then the update restarts your laptop anyway. The dodge, then the disregard — two tiny betrayals in a single sentence. `main.ts` writes that line, and nothing else, to `/output/entry.txt`, deterministically: a fixed string, standard library only, no clock, no randomness, no network.

## Run it

```sh
node main.ts
```

This writes the entry line to `/output/entry.txt` (creating `/output` if needed) and asserts the line is a single non-blank line of 1–140 characters that still names the petty behavior.

---

Built for [make.fun](https://make.fun) — see the bounty at [The Pettiest Line a Program Ever Delivered](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).
