import { SAMPLE_ANSWER_MAX_POINTS } from "@/constants/module-scene";
import { addAnswers } from "@/utils/module-scene/samples/addAnswers";

import { getAward } from "./getAward";

// The percents of the racers after sample answers. Every statement is a
// question for all of them: who gets no points for it falls.
export const raceValues = (
  own: readonly number[],
  answers: readonly number[],
): number[] => {
  const awards = answers.map((answer, index) =>
    getAward(own.length, index, answer),
  );

  return own.map((value, racer) =>
    addAnswers(
      value,
      awards.map(({ places, points }) =>
        places.includes(racer) ? points / SAMPLE_ANSWER_MAX_POINTS : 0,
      ),
    ),
  );
};
