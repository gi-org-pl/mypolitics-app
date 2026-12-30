import type { SwipePoint } from "@/types/survey-swipe";

interface TouchOptions {
  time?: number; // ms, for a test that needs the speed of the finger
  cancelable?: boolean; // not so once the browser scrolls with the finger
}

// Puts fingers on an element, moves them or takes them away: the points are
// those of the fingers still down. A plain event with the touches written into
// it, for not every environment can make a real one. Returns the event, which
// tells whether somebody has taken it for itself.
export const dispatchTouch = (
  element: Element,
  type: "touchstart" | "touchmove" | "touchend" | "touchcancel",
  points: readonly SwipePoint[] = [],
  { time, cancelable = true }: TouchOptions = {},
): Event => {
  const event = new Event(type, { bubbles: true, cancelable });

  Object.defineProperty(event, "touches", {
    value: points.map(({ x, y }) => ({ clientX: x, clientY: y })),
  });
  if (time !== undefined) {
    Object.defineProperty(event, "timeStamp", { value: time });
  }
  element.dispatchEvent(event);

  return event;
};
