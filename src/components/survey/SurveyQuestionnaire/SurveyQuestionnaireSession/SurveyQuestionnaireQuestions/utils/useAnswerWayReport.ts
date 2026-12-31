import { use } from "react";

import type { AnswerWay } from "@/types/analytics";
import type { Survey, SurveySession } from "@/types/survey";
import { sendPosthogOnce } from "@/utils/analytics/sendPosthogOnce";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";

// Tells analytics that a way of answering was used, the first time in the
// session: whether people swipe or use the keyboard, never which question or
// which answer. A run that stays in the browser tab tells nothing.
export const useAnswerWayReport = (
  survey: Survey,
  { id }: SurveySession,
): ((way: AnswerWay) => void) => {
  const isLocal = use(LocalSessionContext) !== undefined;

  return (way) => {
    if (isLocal) return;

    sendPosthogOnce(id, "answer_way_used", {
      quiz: getQuizAddress(survey),
      way,
    });
  };
};
