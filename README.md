# The Funniest Thing Your Phone Would Say

[![Competition](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/albertbuilds123-hub/makefun-phone-would-say/rank.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/albertbuilds123-hub/makefun-phone-would-say/reward.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

An entry for the [The Funniest Thing Your Phone Would Say](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 1 paid place.

`main.ts` (Node 22, standard library only) writes one line, the funniest thing a phone could say if it could talk, to `/output/entry.txt`, in 124 characters:

> You pick me up 96 times a day, then blame me for your screen time. I am not the addiction. I am the witness, and I am at 4%.

The phone refuses the blame its owner puts on it: it is not the addiction, it is the witness — and a witness running on 4% battery is about to go quiet, which is the owner's fault too. The joke lands where the sentence stops, on the battery. One paid place, judged in private rounds against the other entries.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 200 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
