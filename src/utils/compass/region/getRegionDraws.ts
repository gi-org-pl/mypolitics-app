import {
  COMPASS_REGION_DRAWS,
  COMPASS_REGION_PURPOSE,
} from "@/constants/results";
import type { PlanePoint, QuestionContribution } from "@/types/compass";
import { createRandomSequence } from "@/utils/compass/createRandomSequence";

import { toSidePosition } from "./toSidePosition";

const SIDES = 4;

// The positions of a bootstrap over a result's questions: each draw takes as
// many questions as the result has, uniformly and with replacement, adds what
// each gives the four sides, and is placed with `toSidePosition`. A skipped
// question is unknown here: in each draw it gives what a uniformly drawn
// answer of its own would give. A draw in which a side has no maximum has no
// position and is left out. The draws depend only on the contributions and
// the seed.
export const getRegionDraws = (
  contributions: readonly (QuestionContribution | undefined)[],
  seed: string,
  draws = COMPASS_REGION_DRAWS,
): PlanePoint[] => {
  const next = createRandomSequence(seed, COMPASS_REGION_PURPOSE);
  const count = contributions.length;
  const positions: PlanePoint[] = [];

  for (let draw = 0; draw < draws; draw += 1) {
    const points = new Array<number>(SIDES).fill(0);
    const maximums = new Array<number>(SIDES).fill(0);

    for (let pick = 0; pick < count; pick += 1) {
      const contribution = contributions[Math.floor(next() * count)];

      if (!contribution) continue;

      const { answers, chosen } = contribution;
      const totals =
        chosen === null
          ? answers[Math.floor(next() * answers.length)]
          : answers[chosen];

      for (let side = 0; side < SIDES; side += 1) {
        points[side] += totals[side].points;
        maximums[side] += totals[side].maximum;
      }
    }

    const position = toSidePosition(
      points.map((sidePoints, side) => ({
        points: sidePoints,
        maximum: maximums[side],
      })),
    );

    if (position) positions.push(position);
  }

  return positions;
};
