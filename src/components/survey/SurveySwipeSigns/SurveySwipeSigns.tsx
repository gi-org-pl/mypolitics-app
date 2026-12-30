import { twMerge } from "tailwind-merge";

import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";

import { SIGNS } from "./SurveySwipeSigns.constants";
import type { SurveySwipeSignsProps } from "./SurveySwipeSigns.types";

// The icon of the answer each side stands for, on the middle of each edge of
// the place it stands in.
export const SurveySwipeSigns = ({ className }: SurveySwipeSignsProps) =>
  SWIPE_DIRECTIONS.map((direction) => (
    <span
      key={direction}
      className={twMerge(
        "absolute flex size-10 items-center justify-center rounded-full border border-gi-dark-ash bg-background",
        SIGNS[direction].className,
        className,
      )}
    >
      <img src={SIGNS[direction].icon} alt="" className="size-6" />
    </span>
  ));
