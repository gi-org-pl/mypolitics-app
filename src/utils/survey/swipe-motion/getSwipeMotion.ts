import type { SwipeMotion } from "@/types/survey-swipe";

import { createSwipeMotion } from "./createSwipeMotion";

const motions = new WeakMap<HTMLElement, SwipeMotion>();

// The one motion of a card. The card may still be on its way in for the step
// before when the next one begins to move it, and two of them would pull it
// apart.
export const getSwipeMotion = (card: HTMLElement): SwipeMotion => {
  const motion = motions.get(card) ?? createSwipeMotion(card);

  motions.set(card, motion);
  return motion;
};
