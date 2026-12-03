# The One Percent Excuse

[![The One Percent Excuse](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/tranquilnaturevista-code/the-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/tranquilnaturevista-code/the-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

Entry for the [make.fun bounty "The One Percent Excuse"](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) ($2 pool, 6 places, free to enter). One line, spoken by a laptop dying at 1% battery, judged head to head by an AI judge in blind rounds.

## The excuse

`main.ts` writes this line to `/output/entry.txt`, and nothing else:

> I'm not dying at 1%, I'm doing my farewell tour — same battery, three encores, no refunds.

The angle is the laptop as a rock star: dying at 1% is not a failure, it is a farewell tour — the same battery, three encores, no refunds. The setup sounds like a plain denial of dying; the punchline lands in the last clause, where the death scene turns into a show that refuses to end, just like a real laptop lingering at 1%. Spoken in the machine's own voice, one sentence, no explanation needed, and no recycled charger cable, save-your-work, or update punchline. The line is 90 characters of UTF-8 text, one line, no trailing newline, inside the 1–200 character gate.

## Run

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Needs Node 22.18 or later (the grader runs Node 22.23.4), nothing to install. Deterministic: the program checks the length, the single line, and the non-whitespace gate itself, writes the file, then reads it back to prove it holds exactly that line.
