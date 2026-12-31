import { useMemo } from "react";

import { SWIPE_MEDIA_QUERY } from "@/constants/survey-swipe";
import type { Survey } from "@/types/survey";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { isKnowledgeQuiz } from "@/utils/survey/isKnowledgeQuiz";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import { getSwipeAnswers } from "./getSwipeAnswers";

// Whether anything in the quiz can be answered by swiping on this device. Its
// questions alone say so. One held on screen for its explanation
// (`useHeldExplanation`) does not count: it is answered by tapping only.
export const useCanSwipe = (survey: Survey): boolean => {
  const isHeldInHands = useMediaQuery(SWIPE_MEDIA_QUERY);
  const hasSwipeQuestion = useMemo(() => {
    const isKnowledge = isKnowledgeQuiz(survey);

    return survey.questions.some(
      (question) =>
        getSwipeAnswers(question) &&
        !(isKnowledge && toTrimmedText(question.explanation)),
    );
  }, [survey]);

  return isHeldInHands && hasSwipeQuestion;
};
