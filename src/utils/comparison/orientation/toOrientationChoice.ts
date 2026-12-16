import type { OrientationChoice } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import type { QuizResult } from "@/types/results";
import type { Survey } from "@/types/survey";

import { getOrientationCoverage } from "./getOrientationCoverage";
import { getOrientationMatch } from "./getOrientationMatch";

// An orientation as a choice of the picker: how close the taker's result is
// to it - the number the result's ranking gives it, so the list and the
// modules never show two numbers for one orientation - and how much of the
// quiz it answers, worked out here, without asking the API.
export const toOrientationChoice = (
  survey: Pick<Survey, "questions">,
  result: Pick<QuizResult, "scores">,
  orientation: Orientation,
): OrientationChoice => ({
  orientation,
  score: getOrientationMatch(result.scores, orientation.id),
  coverage: getOrientationCoverage(survey, orientation.id),
});
