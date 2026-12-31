import type { SwipeFrame } from "@/types/survey-swipe";

// A frame of the card at rest, going to the right, with the finger in the
// middle of the card `createSwipeCard()` makes.
export const createSwipeFrame = (
  overrides: Partial<SwipeFrame> = {},
): SwipeFrame => ({
  x: 0,
  y: 0,
  degrees: 0,
  scale: 1,
  opacity: 1,
  direction: "right",
  finger: { x: 200, y: 300 },
  fill: 0,
  ...overrides,
});
