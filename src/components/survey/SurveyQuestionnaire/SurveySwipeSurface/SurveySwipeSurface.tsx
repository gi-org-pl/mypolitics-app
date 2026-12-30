import { SWIPE_SURFACE_ATTRIBUTE } from "@/constants/survey-swipe-glass";
import { useIsSwipeReady } from "@/utils/survey/swipe/useIsSwipeReady";

// What the card is made of on its way, from the bottom: what is behind it,
// blurred; the ash, which lets only a hint of it through (`drawSwipeGlass`),
// for the text stands on it; and the light on the edge. While the glass is
// there the card has no ash of its own.
//
// The light is there at rest too, too faint for a single step of brightness:
// painted for the first time in the middle of a drag, it held the first swipe
// up for a quarter of a second.
export const SurveySwipeSurface = () => {
  const isSwipeReady = useIsSwipeReady();

  if (!isSwipeReady) return null;

  return (
    <span
      {...{ [SWIPE_SURFACE_ATTRIBUTE]: "" }}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <span className="absolute inset-0 hidden rounded-4xl backdrop-blur-xl in-data-swipe-glass:block" />
      <span className="absolute inset-0 hidden rounded-4xl bg-gi-ash opacity-[calc(1-0.1*var(--swipe-glass))] will-change-[opacity] in-data-swipe-glass:block" />
      <span className="absolute inset-0 rounded-4xl bg-radial-[circle_farthest-corner_at_var(--swipe-light-x,100%)_var(--swipe-light-y,50%)] from-white from-50% to-white/20 p-px opacity-[0.004] will-change-[opacity] [mask:linear-gradient(#000_0_0)_exclude,linear-gradient(#000_0_0)_content-box] in-data-swipe-glass:opacity-(--swipe-glass)" />
    </span>
  );
};
