import type { SwipeDirection } from "@/types/survey-swipe";

import { getGlowStyle } from "./utils/getGlowStyle";

const SIDEWAYS_CLASS_NAME =
  "inset-y-0 w-1/2 scale-x-[calc(0.5+var(--swipe-glow)*0.5)]";
const UPRIGHT_CLASS_NAME =
  "inset-x-0 h-2/5 scale-y-[calc(0.5+var(--swipe-glow)*0.5)]";

// The strong answers are at the top and the bottom, and their colour is
// stronger, as it is in the answers themselves.
export const SIDES: Record<
  SwipeDirection,
  { className: string; style: { backgroundImage: string } }
> = {
  right: {
    className: `right-0 origin-right ${SIDEWAYS_CLASS_NAME}`,
    style: getGlowStyle("left", "--color-gi-green", 55),
  },
  left: {
    className: `left-0 origin-left ${SIDEWAYS_CLASS_NAME}`,
    style: getGlowStyle("right", "--color-gi-red", 55),
  },
  up: {
    className: `top-0 origin-top ${UPRIGHT_CLASS_NAME}`,
    style: getGlowStyle("bottom", "--color-gi-green", 85),
  },
  down: {
    className: `bottom-0 origin-bottom ${UPRIGHT_CLASS_NAME}`,
    style: getGlowStyle("top", "--color-gi-red", 85),
  },
};
