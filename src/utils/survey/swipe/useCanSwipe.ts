import { useMemo } from "react";

import { SWIPE_MEDIA_QUERY } from "@/constants/survey-swipe";
import type { Survey } from "@/types/survey";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { isKnowledgeQuiz } from "@/utils/survey/isKnowledgeQuiz";

import { getSwipeAnswers } from "./getSwipeAnswers";

// Whether anything in the quiz can be answered by swiping on this device. A
// quiz that checks knowledge has no scale of agreement, and its question
// stays on screen after the answer.
export const useCanSwipe = (survey: Survey): boolean => {
  const isHeldInHands = useMediaQuery(SWIPE_MEDIA_QUERY);
  const hasSwipeQuestion = useMemo(
    () =>
      !isKnowledgeQuiz(survey) &&
      survey.questions.some((question) => getSwipeAnswers(question)),
    [survey],
  );

  return isHeldInHands && hasSwipeQuestion;
};
