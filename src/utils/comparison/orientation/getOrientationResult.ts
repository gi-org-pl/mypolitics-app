import type { QuizResult } from "@/types/results";
import type { Survey } from "@/types/survey";

import { getListingAnswers } from "./getListingAnswers";
import { getOrientationCoverage } from "./getOrientationCoverage";
import { getOrientationScores } from "./getOrientationScores";
import { isCoverageEnough } from "./isCoverageEnough";

// The result an orientation would have, to be put on the modules of a
// comparison like the result of a friend: its scores from its answers, and as
// its answers the first answer of each question that lists it. The answers
// are only there to say which questions it answered: a value counted again
// from them would lose the averaging and the left-out questions of its
// scores, so a module grouped by category takes the scores of the category
// from getOrientationScores. There is no
// result when the orientation answered less of the quiz than the coverage
// threshold: such an orientation is compared question by question only.
export const getOrientationResult = (
  survey: Pick<Survey, "orientations" | "categories" | "questions">,
  orientationId: string,
): QuizResult | undefined => {
  if (!isCoverageEnough(getOrientationCoverage(survey, orientationId))) {
    return undefined;
  }

  return {
    scores: getOrientationScores(survey, orientationId),
    answers: survey.questions.flatMap((question) => {
      const [answer] = getListingAnswers(question, orientationId);

      return answer ? [{ questionId: question.id, answerId: answer.id }] : [];
    }),
  };
};
