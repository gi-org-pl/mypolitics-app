import {
  SWIPE_GLOW_ATTRIBUTE,
  SWIPE_GLOW_CARD_COVER,
  SWIPE_GLOW_CELL_PX,
  SWIPE_GLOW_IN_CARD,
} from "@/constants/survey-swipe-glow";
import type { SwipeGlow } from "@/types/survey-swipe-glow";

import { limitSwipeGlow } from "./limitSwipeGlow";
import { paintSwipeGlow } from "./paintSwipeGlow";

// Puts one painting on every canvas given: over the page first, then in the
// card. All are as large as the first, and none takes any room while there is
// nothing on it.
export const drawSwipeGlow = (
  canvases: Iterable<HTMLCanvasElement>,
  glows: readonly SwipeGlow[],
) => {
  let painting: ImageData | undefined;

  for (const canvas of canvases) {
    canvas.hidden = glows.length === 0;

    const context = canvas.hidden ? null : canvas.getContext("2d");

    if (!context) continue;

    if (!painting) {
      const width = Math.ceil(canvas.clientWidth / SWIPE_GLOW_CELL_PX) || 1;
      const height = Math.ceil(canvas.clientHeight / SWIPE_GLOW_CELL_PX) || 1;

      painting = context.createImageData(width, height);
      paintSwipeGlow(painting, glows);
    }
    if (canvas.getAttribute(SWIPE_GLOW_ATTRIBUTE) === SWIPE_GLOW_IN_CARD) {
      limitSwipeGlow(painting, SWIPE_GLOW_CARD_COVER);
    }
    if (canvas.width !== painting.width) canvas.width = painting.width;
    if (canvas.height !== painting.height) canvas.height = painting.height;

    context.putImageData(painting, 0, 0);
  }
};
