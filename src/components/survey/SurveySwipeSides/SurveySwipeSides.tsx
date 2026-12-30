import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";
import { drawSwipeGlow } from "@/utils/survey/swipe-glow/drawSwipeGlow";
import { getStillSwipeGlow } from "@/utils/survey/swipe-glow/getStillSwipeGlow";

const GLOWS = SWIPE_DIRECTIONS.map((direction) =>
  getStillSwipeGlow(direction, 1),
);

const paint = (canvas: HTMLCanvasElement | null) => {
  if (canvas) drawSwipeGlow([canvas], GLOWS);
};

// A still picture of the colour of each side of the place it stands in: green
// where a swipe agrees, red where it disagrees.
export const SurveySwipeSides = () => (
  <canvas ref={paint} className="absolute inset-0 size-full" />
);
