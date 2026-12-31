import { SURVEY_ANSWER_KINDS } from "@/constants/survey";
import type { SurveyQuestion } from "@/types/survey";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

// A question answered by swiping: its answers are the four steps of the scale,
// from the firmest yes - `${id}-a1`, ... - with their icons.
export const createSwipeQuestion = (
  id: string,
  overrides: Partial<SurveyQuestion> = {},
): SurveyQuestion => {
  const { possibleAnswers, ...question } = createSurveyQuestion(
    id,
    [
      "Zdecydowanie za",
      "Częściowo za",
      "Częściowo przeciw",
      "Zdecydowanie przeciw",
    ],
    overrides,
  );

  return {
    ...question,
    possibleAnswers: possibleAnswers.map((answer, place) => ({
      ...answer,
      step: SURVEY_ANSWER_KINDS[place],
    })),
  };
};
