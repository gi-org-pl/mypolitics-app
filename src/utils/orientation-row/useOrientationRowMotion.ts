import { useState } from "react";
import {
  ORIENTATION_ROW_SHIFT_MAX_MS,
  ORIENTATION_ROW_SHIFT_MIN_MS,
} from "@/constants/orientation-row";
import type { OrientationRowMotionOptions } from "@/types/orientation-row";
import { useIsInView } from "@/utils/dom/useIsInView";
import { useIsPageVisible } from "@/utils/dom/useIsPageVisible";
import { useRandomStep } from "@/utils/motion/useRandomStep";

// The place of a row's orientations, moving on by itself at the row's own
// random interval (4-9 s unless the row gives its own; equal bounds make it a
// steady beat). It stops while the pointer or the focus is on the element
// that holds the row (a quiz card, the hero of the home page), while that
// element is off screen and while the tab is hidden; under reduced motion it
// never starts (useRandomStep). The ref and the handlers go on that element.
export const useOrientationRowMotion = <Element extends HTMLElement>(
  count: number,
  {
    minMs = ORIENTATION_ROW_SHIFT_MIN_MS,
    maxMs = ORIENTATION_ROW_SHIFT_MAX_MS,
    random,
  }: OrientationRowMotionOptions = {},
) => {
  const [ref, isInView] = useIsInView<Element>();
  const isPageVisible = useIsPageVisible();
  const [isPointerOn, setIsPointerOn] = useState(false);
  const [isFocusOn, setIsFocusOn] = useState(false);
  const step = useRandomStep(count, {
    minMs,
    maxMs,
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
