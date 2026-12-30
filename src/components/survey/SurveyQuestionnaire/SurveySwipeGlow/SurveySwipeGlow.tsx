import { SurveySwipeSides } from "@/components/survey/SurveySwipeSides/SurveySwipeSides";
import { SurveySwipeSigns } from "@/components/survey/SurveySwipeSigns/SurveySwipeSigns";
import { SWIPE_SCREEN_ATTRIBUTE } from "@/constants/survey-swipe";
import { useCanSwipe } from "@/utils/survey/swipe/useCanSwipe";
import { useIsSwipeOn } from "@/utils/survey/swipe/useIsSwipeOn";

import { SIGN_CLASS_NAME, STILL_CLASS_NAME } from "./SurveySwipeGlow.constants";
import type { SurveySwipeGlowProps } from "./SurveySwipeGlow.types";

// The colour of the side the card is dragged to, which the movement of the
// card brings out (`drawSwipeFrame`). It is there twice: over the page and
// under the card, and in the ash of the card itself, for the card covers the
// very side it goes to. The one in the card is as large as the screen and is
// held in place while the card moves, so the two are one colour. The question
// and the answers stand above it, and nothing takes a press.
//
// Under reduced motion the demonstration is a picture instead: all four sides
// are coloured, with the icons of their answers.
export const SurveySwipeGlow = ({
  survey,
  isInCard = false,
}: SurveySwipeGlowProps) => {
  const canSwipe = useCanSwipe(survey);
  const isSwipeOn = useIsSwipeOn();

  if (!canSwipe || !isSwipeOn) return null;

  return isInCard ? (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="absolute inset-0 overflow-clip rounded-4xl">
        <span
          {...{ [SWIPE_SCREEN_ATTRIBUTE]: "" }}
          className="absolute top-0 left-0 h-dvh w-screen"
        >
          <SurveySwipeSides />
        </span>
      </span>
      <SurveySwipeSigns className={SIGN_CLASS_NAME} />
    </span>
  ) : (
    <span
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-clip"
    >
      <SurveySwipeSides className={STILL_CLASS_NAME} />
    </span>
  );
};
