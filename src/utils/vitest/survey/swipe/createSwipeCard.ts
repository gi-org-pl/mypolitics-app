import {
  ANSWER_TYPE_ATTRIBUTE,
  SWIPE_ANSWER_KINDS,
  SWIPE_CARD_ATTRIBUTE,
  SWIPE_DIRECTIONS,
  SWIPE_SCREEN_ATTRIBUTE,
} from "@/constants/survey-swipe";
import { SWIPE_SURFACE_ATTRIBUTE } from "@/constants/survey-swipe-glass";

// Where the card stands on the screen of a test, 400 px wide: a drag of 90 px
// gives the answer.
export const SWIPE_CARD_REST = { x: 20, y: 100, width: 360, height: 400 };

// The card of the questionnaire as the swipe knows it, put on the page: its
// surface, the picture of the screen in it, and an answer for every side.
export const createSwipeCard = () => {
  const { x, y, width, height } = SWIPE_CARD_REST;
  const card = document.createElement("div");

  card.setAttribute(SWIPE_CARD_ATTRIBUTE, "");
  card.innerHTML = [
    `<span ${SWIPE_SURFACE_ATTRIBUTE}><span ${SWIPE_SCREEN_ATTRIBUTE}></span></span>`,
    ...SWIPE_DIRECTIONS.map(
      (direction) =>
        `<button type="button" ${ANSWER_TYPE_ATTRIBUTE}="${SWIPE_ANSWER_KINDS[direction]}"></button>`,
    ),
  ].join("");
  card.getBoundingClientRect = () => new DOMRect(x, y, width, height);
  Object.defineProperty(card, "offsetWidth", { value: width });
  document.body.append(card);

  const find = (selector: string) =>
    card.querySelector(selector) as HTMLElement;

  return {
    card,
    surface: find(`[${SWIPE_SURFACE_ATTRIBUTE}]`),
    screen: find(`[${SWIPE_SCREEN_ATTRIBUTE}]`),
    getAnswer: (direction: keyof typeof SWIPE_ANSWER_KINDS) =>
      find(`[${ANSWER_TYPE_ATTRIBUTE}="${SWIPE_ANSWER_KINDS[direction]}"]`),
  };
};
