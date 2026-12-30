import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";

import { SIGNS } from "./SurveySwipeSigns.constants";

// The icon of the answer each side stands for, on the middle of each edge of
// the place it stands in.
export const SurveySwipeSigns = () =>
  SWIPE_DIRECTIONS.map((direction) => (
    <span
      key={direction}
      className={`absolute flex size-8 items-center justify-center rounded-full border border-gi-dark-ash bg-background ${SIGNS[direction].className}`}
    >
      <img src={SIGNS[direction].icon} alt="" className="size-6" />
    </span>
  ));
