import { type PointerEvent, useState } from "react";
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
// steady beat). It stops while a mouse points at the element that holds the
// row (a quiz card, the hero of the home page) or the focus is in it, while
// that element is off screen and while the tab is hidden; under reduced
// motion it never starts (useRandomStep). A finger does not stop it: on a
// phone a tap or a scroll over a card is not pointing at it, as the row does
// not lift for it either (ORIENTATION_ROW_LIFT_CLASS_NAME). The ref and the
// handlers go on that element.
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
      onPointerEnter: (event: PointerEvent<Element>) => {
        if (event.pointerType === "mouse") setIsPointerOn(true);
      },
      onPointerLeave: () => setIsPointerOn(false),
      onFocus: () => setIsFocusOn(true),
      onBlur: () => setIsFocusOn(false),
    },
  };
};
