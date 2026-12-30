import { SWIPE_SCREEN_ATTRIBUTE } from "@/constants/survey-swipe";
import {
  SWIPE_GLOW_ATTRIBUTE,
  SWIPE_GLOW_IN_CARD,
} from "@/constants/survey-swipe-glow";
import { useCanSwipe } from "@/utils/survey/swipe/useCanSwipe";
import { useIsSwipeOn } from "@/utils/survey/swipe/useIsSwipeOn";

import type { SurveySwipeGlowProps } from "./SurveySwipeGlow.types";

// Where the colour of the side the card is dragged to is painted
// (`createSwipeGlow`). It is there twice: over the page and under the card,
// where it only darkens, so the text of the page stays as dark as it was; and
// in the ash of the card itself, paler, for the card covers the very side it
// goes to and its text stands right on the colour. The one in the card is as
// large as the screen and is held in place while the card moves, so the two
// are one colour. Nothing here takes a press.
export const SurveySwipeGlow = ({
  survey,
  isInCard = false,
}: SurveySwipeGlowProps) => {
  const canSwipe = useCanSwipe(survey);
  const isSwipeOn = useIsSwipeOn();

  if (!canSwipe || !isSwipeOn) return null;

  return isInCard ? (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-clip rounded-4xl"
    >
      <span
        {...{ [SWIPE_SCREEN_ATTRIBUTE]: "" }}
        className="absolute top-0 left-0 h-dvh w-screen"
      >
        <canvas
          {...{ [SWIPE_GLOW_ATTRIBUTE]: SWIPE_GLOW_IN_CARD }}
          hidden
          className="size-full"
        />
      </span>
    </span>
  ) : (
    <canvas
      {...{ [SWIPE_GLOW_ATTRIBUTE]: "" }}
      hidden
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 h-dvh w-screen mix-blend-multiply"
    />
  );
};
