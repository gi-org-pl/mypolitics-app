import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";

// The possible answers of a question that list an orientation, in the order
// of the question. There may be none, one or several.
export const getListingAnswers = (
  question: Pick<SurveyQuestion, "possibleAnswers">,
  orientationId: string,
): SurveyPossibleAnswer[] =>
  question.possibleAnswers.filter(({ orientationIds }) =>
    orientationIds.includes(orientationId),
  );
