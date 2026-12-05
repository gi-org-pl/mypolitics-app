import type { OrientationCoverage } from "@/types/comparison";
import type { Survey } from "@/types/survey";

import { getListingAnswers } from "./getListingAnswers";

// How much of a quiz an orientation has answers for: the questions where at
// least one possible answer lists it, out of all the questions.
export const getOrientationCoverage = (
  survey: Pick<Survey, "questions">,
  orientationId: string,
): OrientationCoverage => {
  const total = survey.questions.length;
  const answered = survey.questions.filter(
    (question) => getListingAnswers(question, orientationId).length > 0,
  ).length;

  return { answered, total, share: total > 0 ? answered / total : 0 };
};
