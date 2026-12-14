# The Honest Excuse

[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/c/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/lixiong8703/honest-excuse-deadline/rank.svg)](https://make.fun/c/u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/lixiong8703/honest-excuse-deadline/reward.svg)](https://make.fun/c/u-jackxyz72-the-honest-excuse-edcdb268)

Entry for the make.fun competition
[The Honest Excuse](https://make.fun/c/u-jackxyz72-the-honest-excuse-edcdb268):
a small program that writes one line — the excuse you give your boss for
missing a deadline, honest enough that it might actually work.

## Run

Node 22.18 or later, no dependencies, no network:

```sh
node main.ts
```

This writes the one line to `/output/entry.txt` (UTF-8, no trailing
newline). Set `MAKEFUN_OUTPUT_DIR` to write to a different directory for
local verification:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## How it works

The line was chosen from a 20-candidate elimination run in the judge
brief's order (boss-acceptable excuse, funny, honest, relatable, one
line); it won on the small true details — the first blank cell, the
easier emails — with the confession landing in the second half.

`main.ts` holds the line as a constant, self-checks it against the gate
(1–280 code points, single line, not only white space, no leading or
trailing whitespace — anything out of bounds throws instead of being
silently fixed), writes it, then reads the file back and compares bytes.
The output is deterministic: identical bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
