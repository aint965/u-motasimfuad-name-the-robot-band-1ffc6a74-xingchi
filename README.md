# Name the Robot Band

[![make.fun](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)
[![rank](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74/aint965/u-motasimfuad-name-the-robot-band-1ffc6a74-xingchi/rank.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)
[![reward](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74/aint965/u-motasimfuad-name-the-robot-band-1ffc6a74-xingchi/reward.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)

Entry for the [Name the Robot Band](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74) competition on make.fun.

## The entry

> The Dishwashers — hit single 'Rinse and Repeat' (their only song, played twice).

A band of household robots with one hit: the joke works three ways at once.
"Rinse and Repeat" is the dishwasher's cycle, the music industry's cliché for a
formulaic follow-up single, and — since it is their only song — the band
literally plays the same song twice. It reads like a real band you would tell a
friend about, and the whole thing is 80 characters.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes exactly that one text to
`/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when the variable
is set, which is how the grader invokes it locally. The output is a fixed
string, so every run is byte-identical. The program only creates the output
directory with `mkdirSync`; it never deletes anything.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
