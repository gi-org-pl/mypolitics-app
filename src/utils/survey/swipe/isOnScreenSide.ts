import { SWIPE_BACK_GESTURE_PX } from "@/constants/survey-swipe";

// Whether a finger put down here (px) belongs to the back gesture of the
// browser.
export const isOnScreenSide = (x: number): boolean =>
  x < SWIPE_BACK_GESTURE_PX || x > window.innerWidth - SWIPE_BACK_GESTURE_PX;
