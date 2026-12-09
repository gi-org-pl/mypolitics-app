import { isPageScroller } from "./isPageScroller";

// Until when the anchoring of each element is off.
const suspendedUntil = new WeakMap<HTMLElement, number>();

// Turns the browser's own scroll anchoring off for the content of `scroller`
// for `durationMs`: while a change moves, the browser would otherwise shift
// the scroll on its own to keep some element of its choice in place, against
// the scroll this app keeps (see `useScrollAnchor`). A second change made in
// the meantime keeps it off until its own end.
export const suspendNativeAnchoring = (
  scroller: Element,
  durationMs: number,
): void => {
  const element = isPageScroller(scroller) ? document.body : scroller;

  if (!(element instanceof HTMLElement)) return;

  const until = Math.max(
    suspendedUntil.get(element) ?? 0,
    performance.now() + durationMs,
  );

  suspendedUntil.set(element, until);
  element.style.overflowAnchor = "none";

  setTimeout(() => {
    if (performance.now() < (suspendedUntil.get(element) ?? 0) - 1) return;

    suspendedUntil.delete(element);
    element.style.overflowAnchor = "";
  }, until - performance.now());
};
