# One Sentence: The Text Message You Wish You Had Sent

[![make.fun · u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/aangerk/unsent-text-20261223/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/aangerk/unsent-text-20261223/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)

One sentence: the text message its maker wishes they had sent to
someone and never did. See the bounty:
https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad

## The entry (144 characters)

> dad sorry I didn't come see you the last night, I sat in the garage on level 3 for an hour telling myself you were gonna be there in the morning

## Why this line

- **It is the text, not a note about the wish:** lowercase, no sign-off,
  no final period — it reads as something typed into a thread that
  could no longer be answered, not as written prose about regret.
- **A concrete moment, not a vague feeling:** the garage on level 3,
  one full hour sitting there, "the last night" — the reader sees
  exactly how close the sender got, and where they stopped.
- **The ache is in the self-deception:** "telling myself you were
  gonna be there in the morning" admits the sender knew, and chose
  the morning that never came. Anyone who has put off a hard visit
  recognizes that bargain instantly.
- **Nothing is explained:** no hospital, no diagnosis, no goodbye is
  spelled out; the recipient would have needed none of it, and neither
  does the reader.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line, one sentence (no sentence
terminator), 1–239 characters (144, or 145 with the trailing newline,
inside the 1–240 gate), and that its concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 144 characters (145 with the trailing newline), inside
  the 1–240 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
