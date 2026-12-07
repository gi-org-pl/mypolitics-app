import { useCallback, useEffect, useLayoutEffect, useRef } from "react";

import { MOTION_DURATION_MS } from "@/constants/motion";

import { anchorScroll, type ScrollHold } from "./anchorScroll";
import { getLayoutTop } from "./getLayoutTop";
import { getScrollContainer } from "./getScrollContainer";
import { isPageScroller } from "./isPageScroller";
import { reserveScrollRoom, retainScrollRoom } from "./reserveScrollRoom";
import { suspendNativeAnchoring } from "./suspendNativeAnchoring";

// Some time on top of the movement, for its last frame to be laid out.
const SETTLE_MS = 100;

export type HoldScroll = (
  from: Element | null | undefined,
  getTarget?: ScrollHold["getTarget"],
) => void;

// Keeps the scroll where the visitor is across a change of state they make -
// a list folded, a view opened in place of another. Call the function it
// returns with the element they acted on just before the state changes, and
// with what will stand for it afterwards when that element goes away with
// the change. After the change has been laid out (see `anchorScroll`):
// - nothing that did not change moves: the page is not scrolled, and the
//   page keeps its length below the window (`reserveScrollRoom`), so a
//   change that makes it shorter does not pull it down;
// - only when the element would end up above the window is the page
//   scrolled, so that it stays where it was.
// The browser's own scroll anchoring is off meanwhile, so it does not shift
// the scroll on its own. This holds under reduced motion too, where the
// change is made at once. The room kept below the page goes with the last
// component that uses this hook.
export const useScrollAnchor = (
  durationMs: number = MOTION_DURATION_MS,
): HoldScroll => {
  const holdRef = useRef<ScrollHold | null>(null);
  const stopRef = useRef<() => void>(undefined);

  useLayoutEffect(() => {
    const hold = holdRef.current;

    if (!hold) return;

    holdRef.current = null;
    stopRef.current?.();
    stopRef.current = anchorScroll(hold, durationMs);
  });

  useEffect(() => () => stopRef.current?.(), []);

  // A layout effect, so that the room is let go of before the next page
  // restores its scroll.
  useLayoutEffect(() => retainScrollRoom(), []);

  return useCallback(
    (from, getTarget) => {
      if (!from) return;

      const scroller = getScrollContainer(from);

      if (isPageScroller(scroller)) reserveScrollRoom();
      suspendNativeAnchoring(scroller, durationMs + SETTLE_MS);

      const hold = { from, top: getLayoutTop(from), getTarget };

      holdRef.current = hold;
      // A hold that no change follows is dropped before the next frame, so a
      // later render does not take it for its own.
      requestAnimationFrame(() => {
        if (holdRef.current === hold) holdRef.current = null;
      });
    },
    [durationMs],
  );
};
