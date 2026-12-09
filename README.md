# The Funniest Thing Your Phone Would Say

[![Competition](https://make.fun/badge/competition/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Rank](https://make.fun/badge/rank/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Reward](https://make.fun/badge/reward/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

One line, in a phone's own voice: the funniest thing a phone would say if it
could talk. The phone counts every pickup, watches the blame land on screen
time, and pleads its case from 4% battery.

## Entry

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), then reads it back
and verifies it is a single line of 1–200 characters.

## The line

> You pick me up 96 times a day, then blame me for your screen time. I am not the addiction. I am the witness, and I am at 4%.

124 characters, within the 200-character limit. The joke is one clear idea —
the phone as a witness for the prosecution, testifying against its owner —
and the 4% battery is the punchline arriving as its own dying words.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/phone-out node main.ts
cat /tmp/phone-out/entry.txt
```

## Bounty

[The Funniest Thing Your Phone Would Say](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef) on make.fun — free entry, $2 for 1st place.
