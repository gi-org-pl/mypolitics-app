import { SWIPE_SCREEN_ATTRIBUTE } from "@/constants/survey-swipe";
import { SWIPE_SURFACE_ATTRIBUTE } from "@/constants/survey-swipe-glass";
import {
  SWIPE_GLOW_ATTRIBUTE,
  SWIPE_GLOW_IN_CARD,
} from "@/constants/survey-swipe-glow";
import { useIsSwipeReady } from "@/utils/survey/swipe/useIsSwipeReady";

import type { SurveySwipeSurfaceProps } from "./SurveySwipeSurface.types";

// What the card is made of on its way, from the bottom: what is behind it,
// blurred; the ash, which thins out over it (`drawSwipeGlass`); the colour of
// the side the card goes to; and the light on the edge. While the glass is
// there the card has no ash of its own.
//
// The colour is the one spilt over the page (`SurveySwipeGlow`), paler, for the
// text stands right on it. Its canvas is as large as the screen and is held in
// place while the card moves, so the two are one colour. It gives way to the
// glass, through which the page's own colour is seen, and stays where there is
// no glass.
//
// The light is there at rest too, too faint for a single step of brightness:
// painted for the first time in the middle of a drag, it held the first swipe
// up for a quarter of a second.
export const SurveySwipeSurface = ({ survey }: SurveySwipeSurfaceProps) => {
  const isSwipeReady = useIsSwipeReady(survey);

  if (!isSwipeReady) return null;

  return (
    <span
      {...{ [SWIPE_SURFACE_ATTRIBUTE]: "" }}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <span className="absolute inset-0 hidden rounded-4xl backdrop-blur-xl in-data-swipe-glass:block" />
      <span className="absolute inset-0 hidden rounded-4xl bg-gi-ash opacity-[calc(1-0.5*var(--swipe-glass))] will-change-[opacity] in-data-swipe-glass:block" />
      <span className="absolute inset-0 overflow-clip rounded-4xl in-data-swipe-glass:opacity-[calc(1-var(--swipe-glass))] in-data-swipe-glass:will-change-[opacity]">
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
      <span className="absolute inset-0 rounded-4xl bg-radial-[circle_farthest-corner_at_var(--swipe-light-x,100%)_var(--swipe-light-y,50%)] from-white from-50% to-white/20 p-px opacity-[0.004] will-change-[opacity] [mask:linear-gradient(#000_0_0)_exclude,linear-gradient(#000_0_0)_content-box] in-data-swipe-glass:opacity-(--swipe-glass)" />
    </span>
  );
};
