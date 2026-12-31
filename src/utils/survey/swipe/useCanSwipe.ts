import { useMemo } from "react";

import { SWIPE_MEDIA_QUERY } from "@/constants/survey-swipe";
import type { Survey } from "@/types/survey";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import { getSwipeAnswers } from "./getSwipeAnswers";

// Whether anything in the quiz can be answered by swiping on this device. Its
// questions alone say so.
export const useCanSwipe = (survey: Survey): boolean => {
  const isHeldInHands = useMediaQuery(SWIPE_MEDIA_QUERY);
  const hasSwipeQuestion = useMemo(
    () => survey.questions.some((question) => getSwipeAnswers(question)),
    [survey],
  );

  return isHeldInHands && hasSwipeQuestion;
};
