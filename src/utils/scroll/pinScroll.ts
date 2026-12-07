import { getLayoutTop } from "./getLayoutTop";
import { hasRunningMotion } from "./hasRunningMotion";
import { isPageScroller } from "./isPageScroller";

// What the visitor does to scroll by themselves: from then on the page is
// theirs again.
const TAKEOVER_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"];

// Some time on top of the movement, for the last frame of it to be laid out;
// while something on the page still moves then (a slow device, animations
// slowed down for a recording), the page is checked again that often, up to
// the longest hold.
const SETTLE_MS = 100;
const MAX_HOLD_MS = 3000;

// Scrolls `scroller` so that `target` stays at `top` in the window while the
// layout around it changes, for `durationMs`: at once, and again whenever
// the size of the content changes - every frame of a box that grows or
// shrinks - before the frame is drawn, so the target never visibly moves. It
// keeps on while the content still moves after that time, and stops early
// when the visitor starts to scroll by themselves. Returns what
// stops it.
export const pinScroll = (
  target: Element,
  top: number,
  scroller: Element,
  durationMs: number,
): (() => void) => {
  const isPage = isPageScroller(scroller);
  const correct = () => {
    if (!target.isConnected) return;

    const shift = getLayoutTop(target) - top;

    if (Math.abs(shift) < 0.5) return;

    if (isPage) window.scrollBy({ top: shift, behavior: "instant" });
    else scroller.scrollBy({ top: shift, behavior: "instant" });
  };

  correct();

  const observer =
    typeof ResizeObserver === "function" ? new ResizeObserver(correct) : null;
  const content = isPage ? document.body : scroller.firstElementChild;

  if (content) observer?.observe(content);

  let timer: ReturnType<typeof setTimeout> | undefined;
  const stop = () => {
    observer?.disconnect();
    clearTimeout(timer);
    for (const name of TAKEOVER_EVENTS) {
      window.removeEventListener(name, stop, true);
    }
  };

  const started = performance.now();
  const settle = () => {
    if (
      content &&
      hasRunningMotion(content) &&
      performance.now() - started < MAX_HOLD_MS
    ) {
      timer = setTimeout(settle, SETTLE_MS);
    } else stop();
  };

  timer = setTimeout(settle, durationMs + SETTLE_MS);
  for (const name of TAKEOVER_EVENTS) {
    window.addEventListener(name, stop, { capture: true, passive: true });
  }

  return stop;
};
