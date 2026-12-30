import {
  SWIPE_BACK_GESTURE_PX,
  SWIPE_CROSS_SHARE,
  SWIPE_SLOP_PX,
} from "@/constants/survey-swipe";
import type {
  SwipeAxis,
  SwipeDirection,
  SwipeMotion,
  SwipePoint,
  SwipeSample,
} from "@/types/survey-swipe";

import { canSwipeVertically } from "./canSwipeVertically";
import { getSwipeAxis } from "./getSwipeAxis";
import { getSwipeDirection } from "./getSwipeDirection";
import { getSwipeReach } from "./getSwipeReach";
import { getSwipeThreshold } from "./getSwipeThreshold";
import { getSwipeVelocity } from "./getSwipeVelocity";
import { isSwipeGiven } from "./isSwipeGiven";
import { isSwipeLocked } from "./isSwipeLocked";

interface Grip {
  origin: SwipePoint; // where the finger was put down, then where the card took it
  base: SwipePoint; // where the card was then
  samples: SwipeSample[];
  lean: number;
  isCaught: boolean; // the card was moving by itself: the touch only stops it
  axis?: SwipeAxis; // absent until the finger has chosen one
}

const toPoint = ({ clientX, clientY }: Touch): SwipePoint => ({
  x: clientX,
  y: clientY,
});

// Follows a finger on the card. The card takes the finger only once it knows
// where it goes: a press stays a press, a drag the page has to scroll for
// stays a scroll, and a second finger ends the swipe.
export const trackSwipe = (
  card: HTMLElement,
  motion: SwipeMotion,
  onGiven: (direction: SwipeDirection, velocity: SwipePoint) => void,
): (() => void) => {
  const listeners = new AbortController();
  const { signal } = listeners;
  let grip: Grip | undefined;

  const letGo = (velocity?: SwipePoint) => {
    grip = undefined;
    if (!isSwipeLocked(card)) motion.springBack(velocity);
  };

  const onStart = (event: TouchEvent) => {
    const [touch] = event.touches;
    const isZoomed = (window.visualViewport?.scale ?? 1) > 1.01;

    if (event.touches.length > 1) {
      if (grip) letGo();
      return;
    }
    const isCaught = !isSwipeLocked(card) && motion.hold();

    const isOnSide =
      touch.clientX < SWIPE_BACK_GESTURE_PX ||
      touch.clientX > window.innerWidth - SWIPE_BACK_GESTURE_PX;

    if (isOnSide || isZoomed) {
      letGo();
      return;
    }

    const { top, height } = card.getBoundingClientRect();

    grip = {
      origin: toPoint(touch),
      base: { x: 0, y: 0 },
      samples: [{ ...toPoint(touch), time: event.timeStamp }],
      // Held by its upper half the card leans one way, by the lower the other.
      lean: touch.clientY < top + height / 2 ? 1 : -1,
      isCaught,
    };
  };

  const onMove = (event: TouchEvent) => {
    if (!grip) return;

    const point = toPoint(event.touches[0]);
    const way = { x: point.x - grip.origin.x, y: point.y - grip.origin.y };

    if (!grip.axis) {
      // A finger already down when the new card is there starts from then.
      if (isSwipeLocked(card)) {
        grip.origin = point;
        grip.samples = [{ ...point, time: event.timeStamp }];
        return;
      }

      const axis = getSwipeAxis(way);

      if (!axis) return;

      const direction = getSwipeDirection(way, axis);
      const isScroll =
        axis === "y" &&
        !canSwipeVertically(
          direction,
          card.getBoundingClientRect(),
          window.visualViewport?.height ?? window.innerHeight,
        );

      if (!event.cancelable || isScroll) {
        letGo();
        return;
      }

      // The card gives up only the slop, however far the finger already is.
      const slop = SWIPE_SLOP_PX * getSwipeReach({ x: 1, y: 1 }, direction);

      grip.axis = axis;
      grip.origin = {
        x: grip.origin.x + (axis === "x" ? slop : 0),
        y: grip.origin.y + (axis === "y" ? slop : 0),
      };
      grip.base = motion.getOffset();
    }

    event.preventDefault();
    grip.samples = [
      ...grip.samples.slice(-19),
      { ...point, time: event.timeStamp },
    ];

    const x = point.x - grip.origin.x;
    const y = point.y - grip.origin.y;

    motion.moveTo(
      {
        x: grip.base.x + x * (grip.axis === "x" ? 1 : SWIPE_CROSS_SHARE),
        y: grip.base.y + y * (grip.axis === "y" ? 1 : SWIPE_CROSS_SHARE),
      },
      grip.axis,
      grip.lean,
      point,
    );
  };

  const onEnd = (event: TouchEvent) => {
    if (!grip) return;

    const { axis, samples, isCaught } = grip;

    if (!axis) {
      if (isCaught) event.preventDefault(); // no press on an answer
      letGo();
      return;
    }

    const offset = motion.getOffset();
    const velocity = getSwipeVelocity(samples, event.timeStamp);
    const threshold = getSwipeThreshold(card.offsetWidth);

    if (isSwipeGiven({ offset, velocity, axis, threshold })) {
      grip = undefined;
      onGiven(getSwipeDirection(offset, axis), velocity);
    } else {
      letGo(velocity);
    }
  };

  card.addEventListener("touchstart", onStart, { signal, passive: true });
  card.addEventListener("touchmove", onMove, { signal, passive: false });
  card.addEventListener("touchend", onEnd, { signal });
  card.addEventListener("touchcancel", () => letGo(), { signal });

  return () => listeners.abort();
};
