import {
  SWIPE_REFUSAL_PX,
  SWIPE_REFUSAL_SLANT,
  SWIPEABLE_ATTRIBUTE,
} from "@/constants/survey-swipe";
import type { SwipePoint } from "@/types/survey-swipe";

import { isForeignDrag } from "./isForeignDrag";
import { isOnScreenSide } from "./isOnScreenSide";
import { isPageZoomed } from "./isPageZoomed";
import { isSwipeLocked } from "./isSwipeLocked";
import { shakeCard } from "./shakeCard";

// Shakes a card that cannot be swiped as it stands when a finger tries to:
// once a touch, and only for a way that is clearly sideways, for up and down is
// how the page is scrolled. It only watches, and takes no touch from anything.
export const refuseSwipes = (card: HTMLElement): (() => void) => {
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  let origin: SwipePoint | undefined;

  const forget = () => {
    origin = undefined;
  };

  card.addEventListener(
    "touchstart",
    ({ touches, target }) => {
      const [{ clientX, clientY }] = touches;
      const isWatched =
        touches.length === 1 &&
        !card.hasAttribute(SWIPEABLE_ATTRIBUTE) &&
        !isOnScreenSide(clientX) &&
        !isPageZoomed() &&
        !isForeignDrag(target, card);

      origin = isWatched ? { x: clientX, y: clientY } : undefined;
    },
    options,
  );
  card.addEventListener(
    "touchmove",
    ({ touches }) => {
      if (!origin) return;

      const x = touches[0].clientX - origin.x;
      const y = touches[0].clientY - origin.y;

      // It went up or down first: it scrolls.
      if (Math.abs(y) >= SWIPE_REFUSAL_PX) forget();
      if (
        Math.abs(x) < SWIPE_REFUSAL_PX ||
        Math.abs(x) < Math.abs(y) * SWIPE_REFUSAL_SLANT
      ) {
        return;
      }

      forget();
      if (isSwipeLocked(card) || !getSelection()?.isCollapsed) return;

      shakeCard(card, Math.sign(x));
    },
    options,
  );
  card.addEventListener("touchend", forget, options);
  card.addEventListener("touchcancel", forget, options);

  return () => listeners.abort();
};
