import {
  SWIPE_REFUSAL_OUTLINE,
  SWIPE_REFUSAL_OUTLINE_MS,
  SWIPE_SHAKE_MS,
  SWIPE_SHAKE_PX,
} from "@/constants/survey-swipe";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

// Shakes the card a little, first to the side it was pushed to (1 right,
// -1 left). Under reduced motion its outline shows for a moment instead.
export const shakeCard = (card: HTMLElement, side: number) => {
  if (isMotionReduced()) {
    card.animate(
      { outlineColor: [SWIPE_REFUSAL_OUTLINE, SWIPE_REFUSAL_OUTLINE] },
      SWIPE_REFUSAL_OUTLINE_MS,
    );
    return;
  }

  card.animate(
    { transform: SWIPE_SHAKE_PX.map((x) => `translateX(${x * side}px)`) },
    { duration: SWIPE_SHAKE_MS, easing: "ease-in-out" },
  );
};
