import { SWIPE_MEDIA_QUERY } from "@/constants/survey-swipe";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import { useIsSwipeOn } from "./useIsSwipeOn";

// Whether cards are swiped now: the device is one to do it on, and the person
// has not switched it off. What a card is swiped for is up to the step on it.
export const useIsSwipeReady = (): boolean => {
  const isHeldInHands = useMediaQuery(SWIPE_MEDIA_QUERY);
  const isSwipeOn = useIsSwipeOn();

  return isHeldInHands && isSwipeOn;
};
