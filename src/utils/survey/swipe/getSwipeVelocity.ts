import { SWIPE_VELOCITY_WINDOW_MS } from "@/constants/survey-swipe";
import type { SwipePoint, SwipeSample } from "@/types/survey-swipe";

// The speed (px/s) of a finger lifted at `now`, over at least its last
// SWIPE_VELOCITY_WINDOW_MS of movement: a busy phone tells of few moves, and
// the last of them may be a pixel long. A finger that has rested before it was
// lifted has none.
export const getSwipeVelocity = (
  samples: readonly SwipeSample[],
  now: number,
): SwipePoint => {
  const last = samples.at(-1);

  if (!last || now - last.time > SWIPE_VELOCITY_WINDOW_MS) {
    return { x: 0, y: 0 };
  }

  const first =
    samples
      .filter(({ time }) => last.time - time >= SWIPE_VELOCITY_WINDOW_MS)
      .at(-1) ?? samples[0];
  const seconds = (last.time - first.time) / 1000;

  return seconds > 0
    ? { x: (last.x - first.x) / seconds, y: (last.y - first.y) / seconds }
    : { x: 0, y: 0 };
};
