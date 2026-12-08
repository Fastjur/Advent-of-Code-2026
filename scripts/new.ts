// Usage: node scripts/new.ts <day>
// Creates solutions/dayXX.ts from a template and empty input files.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run new -- <day>");
  process.exit(1);
}
const dd = String(day).padStart(2, "0");

const template = `export function part1(input: string) {
  const lines = input.split("\\n");
  return lines.length;
}

export function part2(input: string) {
  const lines = input.split("\\n");
  return lines.length;
}
`;

const files: [string, string][] = [
  [join(root, "solutions", `day${dd}.ts`), template],
  [join(root, "inputs", `day${dd}.test1.txt`), ""],
  [join(root, "inputs", `day${dd}.test2.txt`), ""],
  [join(root, "inputs", `day${dd}.txt`), ""],
];
for (const [path, content] of files) {
  if (existsSync(path)) {
    console.log(`exists:  ${path}`);
  } else {
    writeFileSync(path, content);
    console.log(`created: ${path}`);
  }
}
