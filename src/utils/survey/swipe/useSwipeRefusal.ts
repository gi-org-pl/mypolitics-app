import { useEffect } from "react";

import { SWIPE_CARD_ATTRIBUTE } from "@/constants/survey-swipe";

import { refuseSwipes } from "./refuseSwipes";
import { useIsSwipeReady } from "./useIsSwipeReady";

// Tells a person who swipes a card that cannot be swiped that it cannot.
export const useSwipeRefusal = () => {
  const isSwipeReady = useIsSwipeReady();

  useEffect(() => {
    const card = document.querySelector<HTMLElement>(
      `[${SWIPE_CARD_ATTRIBUTE}]`,
    );

    if (isSwipeReady && card) return refuseSwipes(card);
  }, [isSwipeReady]);
};
