# Advent of Code 2026 (TypeScript)

Runs on plain Node (v23.6+ runs `.ts` files directly, no build step). Works with `bun` too.

## Layout

```
solutions/day01.ts        export function part1(input: string) / part2(input: string)
inputs/day01.test.txt     example input from the puzzle text
inputs/day01.test2.txt    optional: separate example for part 2 (falls back to day01.test.txt)
inputs/day01.txt          your real puzzle input
```

`inputs/` is git-ignored: Advent of Code asks that inputs are not shared.

## Commands

```sh
npm install                       # once, for editor types and `npm run typecheck`
npm run new -- 1                  # create solutions/day01.ts + empty input files
npm run day -- 1                  # both parts, test and real input
npm run day -- 1 2                # part 2 only
npm run day -- 1 --test           # test input only (-t)
npm run day -- 1 2 --real         # part 2, real input only (-r)
npm run typecheck
```

Or call the script directly: `node scripts/run.ts 1 2 -t` (or `bun scripts/run.ts 1 2 -t`).

The input is passed as a string with `\r\n` normalized and trailing newlines removed.
Solutions may be `async`.
