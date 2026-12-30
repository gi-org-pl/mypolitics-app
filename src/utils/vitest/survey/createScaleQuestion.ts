import type { SurveyQuestion } from "@/types/survey";

import { createSurveyQuestion } from "./createSurveyQuestion";

interface ScaleQuestionOptions {
  forIds?: string[]; // the orientations that get points for agreeing
  againstIds?: string[]; // and the ones that get them for disagreeing
  weight?: number; // of the firm answers; the partial ones have half of it. Default 1
}

// A question with the four answers of the scale, identified by their place,
// from the firmest yes: `${id}-a1`, ...
export const createScaleQuestion = (
  id: string,
  text: string,
  { forIds = [], againstIds = [], weight = 1 }: ScaleQuestionOptions,
): SurveyQuestion => {
  const { possibleAnswers, ...question } = createSurveyQuestion(id, [
    "Zdecydowanie za",
    "Częściowo za",
    "Częściowo przeciw",
    "Zdecydowanie przeciw",
  ]);

  return {
    ...question,
    text,
    possibleAnswers: possibleAnswers.map((answer, place) => ({
      ...answer,
      weight: place === 0 || place === 3 ? weight : weight / 2,
      orientationIds: place < 2 ? forIds : againstIds,
    })),
  };
};
