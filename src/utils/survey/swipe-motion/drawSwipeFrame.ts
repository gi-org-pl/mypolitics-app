import {
  ANSWER_ARMED_ATTRIBUTE,
  ANSWER_FILL_PROPERTY,
  ANSWER_TYPE_ATTRIBUTE,
  SWIPE_ANSWER_KINDS,
  SWIPE_SCREEN_ATTRIBUTE,
  SWIPE_THRESHOLD_FILL,
} from "@/constants/survey-swipe";
import type { SwipeFrame, SwipeRest } from "@/types/survey-swipe";

import { drawSwipeGlass } from "./drawSwipeGlass";

// Puts one frame on the screen, straight on the elements: the card and what it
// is made of, the picture of the screen in it, which stays in place while the
// card moves, and the fill of the answer.
export const drawSwipeFrame = (
  card: HTMLElement,
  rest: SwipeRest,
  frame: SwipeFrame,
) => {
  const { x, y, degrees, scale, opacity, direction, fill } = frame;

  card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${degrees}deg) scale(${scale})`;
  card.style.opacity = String(opacity);

  drawSwipeGlass(card, rest, frame);

  const screen = card.querySelector<HTMLElement>(`[${SWIPE_SCREEN_ATTRIBUTE}]`);

  if (screen) {
    screen.style.transformOrigin = `${rest.width / 2}px ${rest.height / 2}px`;
    screen.style.transform = `scale(${1 / scale}) rotate(${-degrees}deg) translate3d(${-rest.x - x}px, ${-rest.y - y}px, 0)`;
  }

  for (const answer of card.querySelectorAll<HTMLElement>(
    `[${ANSWER_TYPE_ATTRIBUTE}]`,
  )) {
    const isChosen =
      answer.getAttribute(ANSWER_TYPE_ATTRIBUTE) ===
      SWIPE_ANSWER_KINDS[direction];

    answer.style.setProperty(
      ANSWER_FILL_PROPERTY,
      isChosen ? String(fill) : "0",
    );
    answer.toggleAttribute(
      ANSWER_ARMED_ATTRIBUTE,
      isChosen && fill >= SWIPE_THRESHOLD_FILL,
    );
  }
};
