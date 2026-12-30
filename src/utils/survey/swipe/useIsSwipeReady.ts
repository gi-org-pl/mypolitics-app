import type { Survey } from "@/types/survey";

import { useCanSwipe } from "./useCanSwipe";
import { useIsSwipeOn } from "./useIsSwipeOn";

// Whether the quiz is answered by swiping now: it can be on this device, and
// the person has not switched it off.
export const useIsSwipeReady = (survey: Survey): boolean => {
  const canSwipe = useCanSwipe(survey);
  const isSwipeOn = useIsSwipeOn();

  return canSwipe && isSwipeOn;
};
