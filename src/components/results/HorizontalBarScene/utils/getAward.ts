import { SAMPLE_ANSWERS } from "@/constants/module-scene";

import { RACE_SUPPORTERS } from "../HorizontalBarScene.constants";
import type { Award } from "../HorizontalBarScene.types";

// Who gets points for an answer, given as its place on the answer scale, to
// the statement of an index, and how many: an answer in favour counts for
// everyone the statement speaks for, one against for everyone else.
export const getAward = (
  size: number,
  index: number,
  answer: number,
): Award => {
  const statements = RACE_SUPPORTERS[size];
  const supporters = statements[index % statements.length];
  const { points } = SAMPLE_ANSWERS[answer];

  if (points > 0) return { places: supporters, points };

  return {
    places: Array.from({ length: size }, (_, place) => place).filter(
      (place) => !supporters.includes(place),
    ),
    points: SAMPLE_ANSWERS[SAMPLE_ANSWERS.length - 1 - answer].points,
  };
};
