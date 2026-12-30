import { SWIPE_DEMO_DELAY_MS } from "@/constants/survey-swipe";
import type { SwipeMotion } from "@/types/survey-swipe";
import { isBehindDialog } from "@/utils/survey/shortcuts/isBehindDialog";

import { isSwipeLocked } from "@/utils/survey/swipe/isSwipeLocked";
import { swipeDemoSeenFlag } from "@/utils/survey/swipe/swipeFlags";

// Shows once, a moment after the question is there, how the card moves to each
// side. Any press or key ends it, and it gives no answer. It waits for a
// person who is not looking at the question or already has a finger on it.
export const scheduleSwipeDemo = (
  card: HTMLElement,
  motion: SwipeMotion,
): (() => void) => {
  if (swipeDemoSeenFlag.get()) return () => {};

  const listeners = new AbortController();
  const options = { signal: listeners.signal, capture: true, passive: true };
  let timeout: ReturnType<typeof setTimeout>;
  let isShown = false;
  let isPressed = false;

  const wait = () => {
    timeout = setTimeout(show, SWIPE_DEMO_DELAY_MS);
  };

  const show = () => {
    if (
      isPressed ||
      document.hidden ||
      isSwipeLocked(card) ||
      isBehindDialog(card)
    ) {
      wait();
      return;
    }

    isShown = true;
    swipeDemoSeenFlag.set(true);
    motion.demonstrate();
  };

  const onPress = () => {
    isPressed = true;
    if (!isShown) return;

    listeners.abort();
    motion.springBack();
  };

  const onRelease = () => {
    isPressed = false;
  };

  document.addEventListener("touchstart", onPress, options);
  document.addEventListener("keydown", onPress, options);
  document.addEventListener("wheel", onPress, options);
  document.addEventListener("touchend", onRelease, options);
  document.addEventListener("touchcancel", onRelease, options);
  document.addEventListener("keyup", onRelease, options);
  wait();

  return () => {
    clearTimeout(timeout);
    listeners.abort();
  };
};
