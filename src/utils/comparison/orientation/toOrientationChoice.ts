import { ComparisonMode, type OrientationChoice } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import type { ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getAgreementScore } from "@/utils/comparison/agreement/getAgreementScore";

import { getOrientationCoverage } from "./getOrientationCoverage";

// An orientation as a choice of the picker: the agreement a comparison with
// it would give the taker, and how much of the quiz it answers - worked out
// here, without asking the API.
export const toOrientationChoice = (
  survey: Pick<Survey, "questions">,
  answers: readonly ResultAnswer[],
  orientation: Orientation,
): OrientationChoice => ({
  orientation,
  score: getAgreementScore(survey, answers, {
    mode: ComparisonMode.Orientation,
    orientation,
  }),
  coverage: getOrientationCoverage(survey, orientation.id),
});
