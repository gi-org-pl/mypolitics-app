import { SurveySwipeSigns } from "@/components/survey/SurveySwipeSigns/SurveySwipeSigns";
import { useCanSwipe } from "@/utils/survey/swipe/useCanSwipe";
import { useIsSwipeOn } from "@/utils/survey/swipe/useIsSwipeOn";

import type { SurveySwipePictureProps } from "./SurveySwipePicture.types";

// Under reduced motion the demonstration is a picture: all four sides are
// coloured, with the icons of their answers on the edges of the card. They
// stand over the card and not in it, for it cuts off what crosses its sides.
export const SurveySwipePicture = ({ survey }: SurveySwipePictureProps) => {
  const canSwipe = useCanSwipe(survey);
  const isSwipeOn = useIsSwipeOn();

  if (!canSwipe || !isSwipeOn) return null;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden in-data-swipe-still:block"
    >
      <SurveySwipeSigns />
    </span>
  );
};
