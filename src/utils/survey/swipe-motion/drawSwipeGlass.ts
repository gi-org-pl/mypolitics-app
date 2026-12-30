import { SWIPE_THRESHOLD_FILL } from "@/constants/survey-swipe";
import {
  SWIPE_GLASS_ATTRIBUTE,
  SWIPE_GLASS_PROPERTY,
  SWIPE_LIGHT_X_PROPERTY,
  SWIPE_LIGHT_Y_PROPERTY,
  SWIPE_SURFACE_ATTRIBUTE,
} from "@/constants/survey-swipe-glass";
import type { SwipeFrame, SwipeRest } from "@/types/survey-swipe";

import { canShowSwipeGlass } from "./canShowSwipeGlass";
import { getSwipeLight } from "./getSwipeLight";

// Turns the card into glass on its way to the threshold, and back into ash on
// its way home. The blur itself never changes, for a phone would have to set
// up another one for every frame: what is behind the card is blurred from the
// start, and comes through as the ash over it thins out.
export const drawSwipeGlass = (
  card: HTMLElement,
  rest: SwipeRest,
  frame: SwipeFrame,
) => {
  const surface = card.querySelector<HTMLElement>(
    `[${SWIPE_SURFACE_ATTRIBUTE}]`,
  );
  const share = Math.min(frame.fill / SWIPE_THRESHOLD_FILL, 1);
  const isGlass = surface !== null && share > 0 && canShowSwipeGlass();

  card.toggleAttribute(SWIPE_GLASS_ATTRIBUTE, isGlass);
  if (!isGlass) return;

  const light = getSwipeLight(rest, frame);

  surface.style.setProperty(SWIPE_GLASS_PROPERTY, String(share));
  surface.style.setProperty(SWIPE_LIGHT_X_PROPERTY, `${light.x}%`);
  surface.style.setProperty(SWIPE_LIGHT_Y_PROPERTY, `${light.y}%`);
};
