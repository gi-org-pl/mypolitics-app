import { SWIPE_GLOW_CELL_PX } from "@/constants/survey-swipe-glow";
import type { SwipeGlow } from "@/types/survey-swipe-glow";

import { paintSwipeGlow } from "./paintSwipeGlow";

// Puts the painting on the canvas, which takes no room while there is nothing
// on it.
export const drawSwipeGlow = (
  canvas: HTMLCanvasElement | null,
  glows: readonly SwipeGlow[],
) => {
  if (!canvas) return;

  canvas.hidden = glows.length === 0;

  const context = canvas.hidden ? null : canvas.getContext("2d");

  if (!context) return;

  const width = Math.ceil(canvas.clientWidth / SWIPE_GLOW_CELL_PX) || 1;
  const height = Math.ceil(canvas.clientHeight / SWIPE_GLOW_CELL_PX) || 1;
  const painting = context.createImageData(width, height);

  paintSwipeGlow(painting, glows);
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  context.putImageData(painting, 0, 0);
};
