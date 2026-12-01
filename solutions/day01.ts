export function part1(input: string) {
  const lines = input.split("\n").map(line => Number.parseInt(line));

  const idMap: Map<number, number> = new Map();

  for (const line of lines) {
    const val = idMap.getOrInsert(line, 0);
    idMap.set(line, val + 1);
  }

  const sorted = Array.from(idMap.entries()).sort((a,b) => b[1] - a[1]);
  return sorted[0][0] * sorted[1][0] * sorted[2][0];
}

export function part2(input: string) {
  const lines = input.split("\n").map(line => Number.parseInt(line));

  const idMap: Map<number, number> = new Map();

  for (const line of lines) {
    const val = idMap.getOrInsert(line, 0);
    idMap.set(line, val + 1);
  }

  const sorted = Array.from(idMap.entries()).sort((a,b) => a[1] - b[1]);
  return sorted[0][0] * sorted[1][0] * sorted[2][0];
}
