// Usage: node scripts/run.ts <day> [part] [--test | --real]
//   day     1-25
//   part    1 or 2 (default: both)
//   --test  only run against the test input
//   --real  only run against the real input
// Without --test/--real both inputs are run.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

type Solution = {
  part1?: (input: string) => unknown;
  part2?: (input: string) => unknown;
};

const root = join(import.meta.dirname, "..");
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("-")));
const [dayArg, partArg] = args.filter((a) => !a.startsWith("-"));

const day = Number(dayArg);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run day -- <day> [part] [--test | --real]");
  process.exit(1);
}
const parts = partArg ? [Number(partArg)] : [1, 2];
if (parts.some((p) => p !== 1 && p !== 2)) {
  console.error(`Invalid part "${partArg}", use 1 or 2.`);
  process.exit(1);
}
const onlyTest = flags.has("--test") || flags.has("-t");
const onlyReal = flags.has("--real") || flags.has("-r");
const kinds = onlyTest ? ["test"] : onlyReal ? ["real"] : ["test", "real"];

const dd = String(day).padStart(2, "0");
const solutionFile = join(root, "solutions", `day${dd}.ts`);
if (!existsSync(solutionFile)) {
  console.error(
    `No solution file ${solutionFile}. Create it with: npm run new -- ${day}`,
  );
  process.exit(1);
}
const solution: Solution = await import(pathToFileURL(solutionFile).href);

// Each part can have its own example: dayXX.test1.txt for part 1, dayXX.test2.txt
// for part 2. If that file is missing, dayXX.test.txt is used for both parts.
function inputPath(kind: string, part: number): string | undefined {
  const candidates =
    kind === "real"
      ? [`day${dd}.txt`]
      : [`day${dd}.test${part}.txt`, `day${dd}.test.txt`];
  return candidates
    .map((c) => join(root, "inputs", c))
    .find((p) => existsSync(p) && readFileSync(p, "utf8").trim() !== "");
}

for (const part of parts) {
  const fn = part === 1 ? solution.part1 : solution.part2;
  for (const kind of kinds) {
    const label = `Day ${dd} part ${part} (${kind})`;
    if (!fn) {
      console.log(`${label}: part${part} is not exported`);
      continue;
    }
    const file = inputPath(kind, part);
    if (!file) {
      console.log(`${label}: no input file in inputs/ (or it is empty)`);
      continue;
    }
    // Strip only the trailing newline, so leading whitespace in grids is kept.
    const input = readFileSync(file, "utf8")
      .replace(/\r\n/g, "\n")
      .replace(/\n+$/, "");
    const start = performance.now();
    const result = await fn(input);
    const ms = (performance.now() - start).toFixed(2);
    console.log(`${label}: ${result}  [${ms} ms]`);
  }
}
