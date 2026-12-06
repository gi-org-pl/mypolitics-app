import { useState } from "react";
import {
  ORIENTATION_ROW_SHIFT_MAX_MS,
  ORIENTATION_ROW_SHIFT_MIN_MS,
} from "@/constants/orientation-row";
import { useIsInView } from "@/utils/dom/useIsInView";
import { useIsPageVisible } from "@/utils/dom/useIsPageVisible";
import { useRandomStep } from "@/utils/motion/useRandomStep";

// The place of a row's orientations, moving on by itself at the row's own
// random interval. It stops while the pointer or the focus is on the element
// that holds the row (a quiz card, the hero of the home page), while that
// element is off screen and while the tab is hidden; under reduced motion it
// never starts (useRandomStep). The ref and the handlers go on that element.
export const useOrientationRowMotion = <Element extends HTMLElement>(
  count: number,
  random?: () => number,
) => {
  const [ref, isInView] = useIsInView<Element>();
  const isPageVisible = useIsPageVisible();
  const [isPointerOn, setIsPointerOn] = useState(false);
  const [isFocusOn, setIsFocusOn] = useState(false);
  const step = useRandomStep(count, {
    minMs: ORIENTATION_ROW_SHIFT_MIN_MS,
    maxMs: ORIENTATION_ROW_SHIFT_MAX_MS,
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
