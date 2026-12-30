import {
  SWIPE_EDGE_TOLERANCE_PX,
  SWIPE_SCROLL_REST_MS,
} from "@/constants/survey-swipe";

import { isPageZoomed } from "./isPageZoomed";

interface PageScroll {
  isHeld: () => boolean; // a vertical drag on the card is not a scroll
  release: () => void;
}

// Decides ahead of the finger whose a vertical drag on the card is, for a
// browser settles it at the first touch and asks nobody later.
//
// The whole card in sight, and the page at rest: there is nothing on the card
// to scroll to, so the drag is a swipe and the browser may not scroll. A card
// higher than the screen, or a page still moving: the drag is a scroll, and no
// vertical swipe. Two fingers always zoom, and a zoomed page is moved about by
// one finger as anywhere else.
//
// While the card is swiped, the page is neither pulled to be read again nor
// drawn past its ends.
export const holdPageScroll = (
  card: HTMLElement,
  isVertical: boolean, // the card goes up and down too
): PageScroll => {
  // The place of the card, which stays put while the card moves.
  const place = card.parentElement ?? card;
  const root = document.documentElement;
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  const observer = new ResizeObserver(() => update());
  let rest: ReturnType<typeof setTimeout> | undefined;
  let isHeld = false;

  const update = () => {
    const { top, bottom } = place.getBoundingClientRect();
    const height = window.visualViewport?.height ?? window.innerHeight;
    const isInSight =
      top >= -SWIPE_EDGE_TOLERANCE_PX &&
      bottom <= height + SWIPE_EDGE_TOLERANCE_PX;

    isHeld = isVertical && isInSight && rest === undefined && !isPageZoomed();
    card.style.touchAction = isPageZoomed()
      ? "auto"
      : isHeld
        ? "pinch-zoom"
        : "pan-y pinch-zoom";
  };

  const onScroll = () => {
    clearTimeout(rest);
    rest = setTimeout(() => {
      rest = undefined;
      update();
    }, SWIPE_SCROLL_REST_MS);
    update();
  };

  window.addEventListener("scroll", onScroll, options);
  window.addEventListener("resize", update, options);
  window.visualViewport?.addEventListener("resize", update, options);
  observer.observe(place);
  observer.observe(document.body);
  root.style.overscrollBehaviorY = "none";
  update();

  return {
    isHeld: () => isHeld,
    release: () => {
      listeners.abort();
      observer.disconnect();
      clearTimeout(rest);
      card.style.touchAction = "";
      root.style.overscrollBehaviorY = "";
    },
  };
};
