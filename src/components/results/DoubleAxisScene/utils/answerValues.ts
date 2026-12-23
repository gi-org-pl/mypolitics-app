import {
  SAMPLE_ANSWER_MAX_POINTS,
  SAMPLE_ANSWERS,
} from "@/constants/module-scene";
import { addAnswers } from "@/utils/module-scene/addAnswers";

import type { PoleSide, PoleValues } from "../DoubleAxisScene.types";
import { getAskedSide } from "./getAskedSide";

// The percents of both sides after sample answers, given as places on the
// answer scale. Each side is counted on its own, from the questions that
// speak for it.
export const answerValues = (
  own: PoleValues,
  answers: readonly number[],
): PoleValues => {
  const count = (side: PoleSide) =>
    addAnswers(
      own[side],
      answers
        .filter((_, index) => getAskedSide(index, own) === side)
        .map(
          (answer) => SAMPLE_ANSWERS[answer].points / SAMPLE_ANSWER_MAX_POINTS,
        ),
    );

  return { start: count("start"), end: count("end") };
};
