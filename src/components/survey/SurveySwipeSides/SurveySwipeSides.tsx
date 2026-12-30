import { drawSwipeSides } from "@/utils/survey/swipe-glow/drawSwipeSides";

// A still picture of the colour of each side of the place it stands in: green
// where a swipe agrees, red where it disagrees.
export const SurveySwipeSides = () => (
  <canvas ref={drawSwipeSides} className="absolute inset-0 size-full" />
);
