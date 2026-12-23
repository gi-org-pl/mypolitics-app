import type { PoleSide, PoleValues } from "@/types/module-scene";
import { addAnswers } from "@/utils/module-scene/samples/addAnswers";
import { toShares } from "@/utils/module-scene/samples/toShares";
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
      toShares(answers.filter((_, index) => getAskedSide(index, own) === side)),
    );

  return { start: count("start"), end: count("end") };
};
