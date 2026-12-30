import { SWIPE_GLOW_ATTRIBUTE } from "@/constants/survey-swipe-glow";
import { useIsSwipeReady } from "@/utils/survey/swipe/useIsSwipeReady";

import type { SurveySwipeGlowProps } from "./SurveySwipeGlow.types";

// Where the colour of the side the card is dragged to is painted
// (`createSwipeGlow`): over the page and under the card, where it only darkens,
// so the text of the page stays as dark as it was. The card covers the very
// side it goes to, so it has the colour in its own surface too
// (`SurveySwipeSurface`). Nothing here takes a press.
export const SurveySwipeGlow = ({ survey }: SurveySwipeGlowProps) => {
  const isSwipeReady = useIsSwipeReady(survey);

  if (!isSwipeReady) return null;

  return (
    <canvas
      {...{ [SWIPE_GLOW_ATTRIBUTE]: "" }}
      hidden
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 h-dvh w-screen mix-blend-multiply"
    />
  );
};
