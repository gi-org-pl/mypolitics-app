import { useLingui } from "@lingui/react";

import { SAMPLE_ANSWERS } from "@/constants/module-scene";
import type { SurveyQuestion } from "@/types/survey";

// A sample statement as a question of a quiz, for the answer scale.
export const useSampleQuestion = (text: string): SurveyQuestion => {
  const { i18n } = useLingui();

  return {
    id: "sample",
    text,
    answerType: "agree-or-disagree",
    possibleAnswers: SAMPLE_ANSWERS.map(({ step, label, points }) => ({
      id: step,
      text: i18n._(label),
      step,
      weight: points,
      orientationIds: [],
    })),
  };
};
