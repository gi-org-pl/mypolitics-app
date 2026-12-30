import { useEffect, useEffectEvent } from "react";
import { flushSync } from "react-dom";

import { SWIPE_CARD_ATTRIBUTE } from "@/constants/survey-swipe";
import type { Survey, SurveyQuestion } from "@/types/survey";
import type { SwipeDirection, SwipePoint } from "@/types/survey-swipe";
import { getSwipeAnswers } from "@/utils/survey/swipe/getSwipeAnswers";
import { swipeDemoSeenFlag } from "@/utils/survey/swipe/swipeFlags";
import { trackSwipe } from "@/utils/survey/swipe/trackSwipe";
import { useCanSwipe } from "@/utils/survey/swipe/useCanSwipe";
import { useIsSwipeOn } from "@/utils/survey/swipe/useIsSwipeOn";
import { createSwipeMotion } from "@/utils/survey/swipe-motion/createSwipeMotion";
import { scheduleSwipeDemo } from "@/utils/survey/swipe-motion/scheduleSwipeDemo";

interface AnswerSwipe {
  survey: Survey;
  question?: SurveyQuestion;
  lock: () => void;
  onAnswer: (answerId: string) => void;
}

// Answers the question by the card of the questionnaire swiped to a side,
// where the question and the device have it. The screen is locked while the
// card flies away, as while a pressed answer is acknowledged, and the answer
// is recorded when the card is out of sight.
export const useAnswerSwipe = ({
  survey,
  question,
  lock,
  onAnswer,
}: AnswerSwipe) => {
  const canSwipe = useCanSwipe(survey);
  const isSwipeOn = useIsSwipeOn();
  const answers = question && getSwipeAnswers(question);
  const isActive = canSwipe && isSwipeOn && answers !== undefined;

  const getAnswerId = useEffectEvent(
    (direction: SwipeDirection) => answers?.[direction],
  );
  const give = useEffectEvent(onAnswer);
  const lockScreen = useEffectEvent(lock);

  useEffect(() => {
    const card = document.querySelector<HTMLElement>(
      `[${SWIPE_CARD_ATTRIBUTE}]`,
    );

    if (!isActive || !card) return;

    const motion = createSwipeMotion(card);
    const cancelDemo = scheduleSwipeDemo(card, motion);
    const stopTracking = trackSwipe(
      card,
      motion,
      (direction: SwipeDirection, velocity: SwipePoint) => {
        const answerId = getAnswerId(direction);

        if (answerId === undefined) return;

        swipeDemoSeenFlag.set(true);
        lockScreen();
        motion.leave(direction, velocity, () =>
          flushSync(() => give(answerId)),
        );
      },
    );

    // The browser keeps the vertical scroll until a swipe takes the finger.
    card.style.touchAction = "pan-y pinch-zoom";

    return () => {
      cancelDemo();
      stopTracking();
      motion.dispose();
      card.style.touchAction = "";
    };
  }, [isActive]);
};
