import { getLayoutTop } from "./getLayoutTop";
import { getScrollContainer } from "./getScrollContainer";
import { isPageScroller } from "./isPageScroller";
import { pinScroll } from "./pinScroll";

export interface ScrollHold {
  from: Element; // what the visitor acted on
  top: number; // where it was in the window when they did
  getTarget?: () => Element | null | undefined; // what stands for it after the change, when it is not there any more
}

// Settles the scroll after a change of state, once the new layout is there.
// The page is not scrolled - what did not change stays where it is - unless
// the element the visitor acted on (or what took its place) would now be
// above the top of the window, out of sight: a long list folded under the
// control that folds it. Then the page is scrolled so that it stays where it
// was, for as long as the change moves. Returns what stops that.
export const anchorScroll = (
  { from, top, getTarget }: ScrollHold,
  durationMs: number,
): (() => void) => {
  const target = getTarget?.() ?? (from.isConnected ? from : null);

  if (!target) return () => undefined;

  const scroller = getScrollContainer(target);
  const viewTop = isPageScroller(scroller)
    ? 0
    : scroller.getBoundingClientRect().top;

  if (getLayoutTop(target) >= viewTop) return () => undefined;

  return pinScroll(target, top, scroller, durationMs);
};
