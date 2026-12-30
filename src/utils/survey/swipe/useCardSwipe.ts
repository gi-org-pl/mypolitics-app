import { useEffect, useEffectEvent } from "react";
import { flushSync } from "react-dom";

import {
  SWIPE_CARD_ATTRIBUTE,
  SWIPEABLE_ATTRIBUTE,
} from "@/constants/survey-swipe";
import type { SwipeDirection, SwipeOffer } from "@/types/survey-swipe";
import { getSwipeMotion } from "@/utils/survey/swipe-motion/getSwipeMotion";
import { scheduleSwipeDemo } from "@/utils/survey/swipe-motion/scheduleSwipeDemo";

import { trackSwipe } from "./trackSwipe";
import { useIsSwipeReady } from "./useIsSwipeReady";

interface CardSwipe {
  offer?: SwipeOffer; // one of the constants; nothing to swipe for without it
  onLeave?: () => void; // the card is let go of, and flies away
  onGone: (direction: SwipeDirection) => void; // out of sight
}

// Swipes the card of the questionnaire for what the step on it offers. What
// the swipe stands for is done when the card is out of sight.
export const useCardSwipe = ({ offer, onLeave, onGone }: CardSwipe) => {
  const isSwipeReady = useIsSwipeReady();
  const activeOffer = isSwipeReady ? offer : undefined;
  const announce = useEffectEvent(() => onLeave?.());
  const give = useEffectEvent(onGone);

  useEffect(() => {
    const card = document.querySelector<HTMLElement>(
      `[${SWIPE_CARD_ATTRIBUTE}]`,
    );

    if (!activeOffer || !card) return;

    const motion = getSwipeMotion(card);
    const cancelDemo = activeOffer.hasColor
      ? scheduleSwipeDemo(card, motion)
      : undefined;
    const stopTracking = trackSwipe(
      card,
      motion,
      activeOffer,
      (direction, velocity) => {
        announce();
        motion.leave(direction, velocity, () =>
          flushSync(() => give(direction)),
        );
      },
    );

    card.setAttribute(SWIPEABLE_ATTRIBUTE, "");

    return () => {
      cancelDemo?.();
      stopTracking();
      motion.dispose();
      card.removeAttribute(SWIPEABLE_ATTRIBUTE);
    };
  }, [activeOffer]);
};
