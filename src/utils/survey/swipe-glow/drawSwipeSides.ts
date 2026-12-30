import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";

import { drawSwipeGlow } from "./drawSwipeGlow";
import { getStillSwipeGlow } from "./getStillSwipeGlow";

// The colour of all four sides at once, at its densest. Fits the `ref` of a
// canvas, so it takes the `null` React gives when the canvas goes away.
export const drawSwipeSides = (canvas: HTMLCanvasElement | null) => {
  if (!canvas) return;

  drawSwipeGlow(
    [canvas],
    SWIPE_DIRECTIONS.map((direction) => getStillSwipeGlow(direction, 1)),
  );
};
