import { twMerge } from "tailwind-merge";

import {
  SWIPE_DIRECTIONS,
  SWIPE_GLOW_ATTRIBUTE,
} from "@/constants/survey-swipe";

import { SIDES } from "./SurveySwipeSides.constants";
import type { SurveySwipeSidesProps } from "./SurveySwipeSides.types";

// The colour of each side of the place it stands in: green where a swipe
// agrees, red where it disagrees, the stronger the closer to the edge.
export const SurveySwipeSides = ({ className }: SurveySwipeSidesProps) =>
  SWIPE_DIRECTIONS.map((direction) => (
    <span
      key={direction}
      {...{ [SWIPE_GLOW_ATTRIBUTE]: direction }}
      style={SIDES[direction].style}
      className={twMerge(
        "absolute opacity-(--swipe-glow) [--swipe-glow:0]",
        SIDES[direction].className,
        className,
      )}
    />
  ));
