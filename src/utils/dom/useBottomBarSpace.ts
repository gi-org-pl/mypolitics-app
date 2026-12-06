import { useCallback } from "react";

import { BOTTOM_BAR_SPACE_PROPERTY } from "@/constants/layout";

// While a bar is fixed to the bottom of the screen, the page keeps that much
// room after its end - the bar's height in a custom property of the root
// element, which the page frame reads as its bottom padding - so the end of
// the page, the footer, can always be scrolled out from under the bar. Where
// the bar is not fixed (a computer), the room is 0. Returns the ref to put
// on the bar: the room is kept while the bar is on the page. Without a
// ResizeObserver the height is taken once and on every resize of the window.
export const useBottomBarSpace = () =>
  useCallback((bar: HTMLElement | null) => {
    if (!bar) return;

    const root = document.documentElement;
    const update = () => {
      const isFixed = getComputedStyle(bar).position === "fixed";

      root.style.setProperty(
        BOTTOM_BAR_SPACE_PROPERTY,
        isFixed ? `${bar.offsetHeight}px` : "0px",
      );
    };
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);

    update();
    observer?.observe(bar);
    window.addEventListener("resize", update);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
      root.style.removeProperty(BOTTOM_BAR_SPACE_PROPERTY);
    };
  }, []);
