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

// Lets a hint of what is behind the card through on its way to the threshold,
// and turns it back into ash on its way home. The blur itself never changes,
// for a phone would have to set up another one for every frame: what is behind
// the card is blurred from the start, and comes through as the ash over it
// thins out.
export const drawSwipeGlass = (
  card: HTMLElement,
  rest: SwipeRest,
  frame: SwipeFrame,
) => {
  const surface = card.querySelector<HTMLElement>(
    `[${SWIPE_SURFACE_ATTRIBUTE}]`,
  );
  const isGlass = surface !== null && frame.fill > 0 && canShowSwipeGlass();

  card.toggleAttribute(SWIPE_GLASS_ATTRIBUTE, isGlass);
  if (!isGlass) return;

  const light = getSwipeLight(rest, frame);

  surface.style.setProperty(SWIPE_GLASS_PROPERTY, String(frame.fill));
  surface.style.setProperty(SWIPE_LIGHT_X_PROPERTY, `${light.x}%`);
  surface.style.setProperty(SWIPE_LIGHT_Y_PROPERTY, `${light.y}%`);
};
