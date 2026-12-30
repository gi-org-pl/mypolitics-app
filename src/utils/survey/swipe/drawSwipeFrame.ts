import {
  ANSWER_ARMED_ATTRIBUTE,
  ANSWER_FILL_PROPERTY,
  ANSWER_TYPE_ATTRIBUTE,
  SWIPE_ANSWER_KINDS,
  SWIPE_GLOW_ATTRIBUTE,
  SWIPE_GLOW_PROPERTY,
  SWIPE_SCREEN_ATTRIBUTE,
  SWIPE_THRESHOLD_FILL,
} from "@/constants/survey-swipe";
import type { SwipeFrame, SwipeRest } from "@/types/survey-swipe";

// Puts one frame on the screen, straight on the elements: the card, the colour
// of its side - behind the card, and in the ash of the card itself, where it
// stays lined up with the screen - and the fill of the answer.
export const drawSwipeFrame = (
  card: HTMLElement,
  rest: SwipeRest,
  { x, y, degrees, scale, opacity, direction, glow, fill }: SwipeFrame,
) => {
  card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${degrees}deg) scale(${scale})`;
  card.style.opacity = String(opacity);

  const screen = card.querySelector<HTMLElement>(`[${SWIPE_SCREEN_ATTRIBUTE}]`);

  if (screen) {
    screen.style.transformOrigin = `${rest.width / 2}px ${rest.height / 2}px`;
    screen.style.transform = `scale(${1 / scale}) rotate(${-degrees}deg) translate3d(${-rest.x - x}px, ${-rest.y - y}px, 0)`;
  }

  for (const side of document.querySelectorAll<HTMLElement>(
    `[${SWIPE_GLOW_ATTRIBUTE}]`,
  )) {
    const isChosen = side.getAttribute(SWIPE_GLOW_ATTRIBUTE) === direction;

    side.style.setProperty(SWIPE_GLOW_PROPERTY, isChosen ? String(glow) : "0");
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
