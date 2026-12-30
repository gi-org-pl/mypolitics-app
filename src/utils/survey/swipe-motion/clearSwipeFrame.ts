import {
  ANSWER_ARMED_ATTRIBUTE,
  ANSWER_FILL_PROPERTY,
  ANSWER_TYPE_ATTRIBUTE,
} from "@/constants/survey-swipe";
import { SWIPE_GLASS_ATTRIBUTE } from "@/constants/survey-swipe-glass";

// Puts the card back at rest. The picture of the screen in it stays lined up as
// `drawSwipeFrame` left it, for its colour may still be on its way out.
export const clearSwipeFrame = (card: HTMLElement) => {
  card.style.transform = "";
  card.style.opacity = "";
  card.removeAttribute(SWIPE_GLASS_ATTRIBUTE);

  for (const answer of card.querySelectorAll<HTMLElement>(
    `[${ANSWER_TYPE_ATTRIBUTE}]`,
  )) {
    answer.style.removeProperty(ANSWER_FILL_PROPERTY);
    answer.removeAttribute(ANSWER_ARMED_ATTRIBUTE);
  }
};
