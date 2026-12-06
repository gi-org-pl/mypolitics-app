import { useState } from "react";

import { useIsInView } from "@/utils/dom/useIsInView";
import { useIsPageVisible } from "@/utils/dom/useIsPageVisible";
import { useRandomStep } from "@/utils/motion/useRandomStep";

import {
  QUIZ_CARD_SHIFT_MAX_MS,
  QUIZ_CARD_SHIFT_MIN_MS,
} from "../QuizCard.constants";

// The place of the card's orientations, moving on by itself at the card's own
// random interval. It stops while the pointer or the focus is on the card,
// while the card is off screen and while the tab is hidden; under reduced
// motion it never starts (useRandomStep). The handlers go on the card.
export const useQuizCardMotion = <Element extends HTMLElement>(
  count: number,
  random?: () => number,
) => {
  const [ref, isInView] = useIsInView<Element>();
  const isPageVisible = useIsPageVisible();
  const [isPointerOn, setIsPointerOn] = useState(false);
  const [isFocusOn, setIsFocusOn] = useState(false);
  const step = useRandomStep(count, {
    minMs: QUIZ_CARD_SHIFT_MIN_MS,
    maxMs: QUIZ_CARD_SHIFT_MAX_MS,
    isPaused: isPointerOn || isFocusOn || !isInView || !isPageVisible,
    random,
  });

  return {
    ref,
    step,
    handlers: {
      onPointerEnter: () => setIsPointerOn(true),
      onPointerLeave: () => setIsPointerOn(false),
      onFocus: () => setIsFocusOn(true),
      onBlur: () => setIsFocusOn(false),
    },
  };
};
