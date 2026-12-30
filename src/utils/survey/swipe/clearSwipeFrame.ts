import {
  ANSWER_ARMED_ATTRIBUTE,
  ANSWER_FILL_PROPERTY,
  ANSWER_TYPE_ATTRIBUTE,
  SWIPE_GLOW_ATTRIBUTE,
  SWIPE_GLOW_PROPERTY,
  SWIPE_SCREEN_ATTRIBUTE,
} from "@/constants/survey-swipe";

// Leaves nothing of `drawSwipeFrame` on the page.
export const clearSwipeFrame = (card: HTMLElement) => {
  card.style.transform = "";
  card.style.opacity = "";

  const screen = card.querySelector<HTMLElement>(`[${SWIPE_SCREEN_ATTRIBUTE}]`);

  if (screen) screen.style.transform = "";

  for (const side of document.querySelectorAll<HTMLElement>(
    `[${SWIPE_GLOW_ATTRIBUTE}]`,
  )) {
    side.style.removeProperty(SWIPE_GLOW_PROPERTY);
  }

  for (const answer of card.querySelectorAll<HTMLElement>(
    `[${ANSWER_TYPE_ATTRIBUTE}]`,
  )) {
    answer.style.removeProperty(ANSWER_FILL_PROPERTY);
    answer.removeAttribute(ANSWER_ARMED_ATTRIBUTE);
  }
};
