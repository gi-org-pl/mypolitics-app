import { useState } from "react";

import { EXAMPLE_HOLIDAY_ANSWERS } from "@/constants/how-it-works";
import type { HolidayAnswers } from "@/types/how-it-works";
import type { SurveyAnswerKind } from "@/types/survey";

const NO_ANSWERS: HolidayAnswers = {};

// The answers every scene of the page is drawn from: the example ones until
// the reader answers the first question, the reader's own from then on. An
// answer changed in a later scene changes the set that is shown.
export const useHolidayAnswers = () => {
  const [own, setOwn] = useState(NO_ANSWERS);
  const [example, setExample] = useState(EXAMPLE_HOLIDAY_ANSWERS);
  const isOwn = Object.keys(own).length > 0;

  const answer = (questionId: string, step: SurveyAnswerKind | null) =>
    setOwn((current) => ({ ...current, [questionId]: step }));

  return {
    own,
    shown: isOwn ? own : example,
    isOwn,
    answer,
    change: (questionId: string, step: SurveyAnswerKind) =>
      isOwn
        ? answer(questionId, step)
        : setExample((current) => ({ ...current, [questionId]: step })),
    restart: () => setOwn(NO_ANSWERS),
  };
};
