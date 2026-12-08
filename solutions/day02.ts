const Waypoint = {
  RED: "r",
  ORANGE: "o",
  YELLOW: "y",
  GREEN: "g",
  BLUE: "b",
  VIOLET: "v",
} as const;
type Waypoint = (typeof Waypoint)[keyof typeof Waypoint];
const allWaypoints = Object.values(Waypoint);

function isWaypoint(input: unknown): input is Waypoint {
  if (typeof input !== "string") {
    return false;
  }
  return (allWaypoints as string[]).includes(input);
}

function parseWaypoints(input: string): Waypoint[] {
  return [...input].map((char) => {
    if (!isWaypoint(char)) throw new Error(`Unknown waypoint: ${char}`);
    return char;
  });
}

const WAYPOINT_STRING =
  `${Waypoint.RED}${Waypoint.ORANGE}${Waypoint.YELLOW}${Waypoint.GREEN}${Waypoint.BLUE}${Waypoint.VIOLET}` as const;

const WAYPOINT_DISTANCES: Record<Waypoint, Record<Waypoint, number>> = {
  [Waypoint.RED]: {
    [Waypoint.RED]: 6,
    [Waypoint.ORANGE]: 1,
    [Waypoint.YELLOW]: 2,
    [Waypoint.GREEN]: 3,
    [Waypoint.BLUE]: 4,
    [Waypoint.VIOLET]: 5,
  },
  [Waypoint.ORANGE]: {
    [Waypoint.ORANGE]: 6,
    [Waypoint.YELLOW]: 1,
    [Waypoint.GREEN]: 2,
    [Waypoint.BLUE]: 3,
    [Waypoint.VIOLET]: 4,
    [Waypoint.RED]: 5,
  },
  [Waypoint.YELLOW]: {
    [Waypoint.YELLOW]: 6,
    [Waypoint.GREEN]: 1,
    [Waypoint.BLUE]: 2,
    [Waypoint.VIOLET]: 3,
    [Waypoint.RED]: 4,
    [Waypoint.ORANGE]: 5,
  },
  [Waypoint.GREEN]: {
    [Waypoint.GREEN]: 6,
    [Waypoint.BLUE]: 1,
    [Waypoint.VIOLET]: 2,
    [Waypoint.RED]: 3,
    [Waypoint.ORANGE]: 4,
    [Waypoint.YELLOW]: 5,
  },
  [Waypoint.BLUE]: {
    [Waypoint.BLUE]: 6,
    [Waypoint.VIOLET]: 1,
    [Waypoint.RED]: 2,
    [Waypoint.ORANGE]: 3,
    [Waypoint.YELLOW]: 4,
    [Waypoint.GREEN]: 5,
  },
  [Waypoint.VIOLET]: {
    [Waypoint.VIOLET]: 6,
    [Waypoint.RED]: 1,
    [Waypoint.ORANGE]: 2,
    [Waypoint.YELLOW]: 3,
    [Waypoint.GREEN]: 4,
    [Waypoint.BLUE]: 5,
  },
};

function getDistance(from: Waypoint, to: Waypoint) {
  return WAYPOINT_DISTANCES[from][to];
}

export function part1(input: string) {
  const lines = input.split("\n").map(parseWaypoints);
  const lastDistance: number = 0;
  for (const line of lines) {
    doPart1(line, Waypoint.RED);
  }
  return lastDistance;
}

function doPart1(input: Waypoint[], currentPosition: Waypoint) {
  let totalDistance = 0;
  for (const toWaypoint of input) {
    const dist = getDistance(currentPosition, toWaypoint);
    // console.log(`From ${currentPosition} to ${toWaypoint}: ${dist}`);
    totalDistance += dist;
    currentPosition = toWaypoint;
  }
  console.log(`${input}: ${totalDistance}`);
  return totalDistance;
}

export function part2(input: string) {
  const lines = input.split("\n").map(parseWaypoints);
  let lastDistance = 0;
  for (const line of lines) {
    console.log(`\n${line}`);
    const distance = doPart2(line, Waypoint.RED);
    console.log(distance);
    lastDistance = distance;
  }
  return lastDistance;
}

// let iteration = 0;
// const MAX_ITERATIONS = 5;

function doPart2(input: Waypoint[], currentPosition: Waypoint): number {
  // iteration += 1;
  // if (iteration >= MAX_ITERATIONS) {
  //   console.error("Max iterations hit, stopping");
  //   return -1;
  // }
  if (input.length <= 0) {
    console.log("Out of input!");
    return 0;
  }
  console.log("\nInput", input, "currentPosition", currentPosition);

  const instructionsAvailable = getInstructionsAvailable(input);
  console.log("instructionsAvailable", instructionsAvailable);

  const largestDistanceFromCurrent = (
    Object.entries(WAYPOINT_DISTANCES[currentPosition]) as [Waypoint, number][]
  )
    .filter((waypoint) => {
      return instructionsAvailable.includes(waypoint[0]);
    })
    .reduce((best, current) => {
      return current[1] > best[1] ? current : best;
    });
  console.log("largestDistanceFromCurrent", largestDistanceFromCurrent);

  const instructions = input.filter(
    (waypoint) => waypoint === largestDistanceFromCurrent[0],
  );
  const distanceTravelled = doPart1(instructions, currentPosition);
  console.log("distanceTravelled", distanceTravelled);

  const remainingInput = input.filter(
    (instruction) => instruction !== largestDistanceFromCurrent[0],
  );
  console.log("remainingInput", remainingInput);

  return (
    distanceTravelled + doPart2(remainingInput, largestDistanceFromCurrent[0])
  );
}

function getInstructionsAvailable(input: Waypoint[]) {
  return [...new Set(input)];
}
