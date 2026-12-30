import type { Spring, SwipeDirection } from "@/types/survey-swipe";
import type { SwipeGlowLayer } from "@/types/survey-swipe-glow";

// The canvases the colour is painted on: over the page, or in the card.
export const SWIPE_GLOW_ATTRIBUTE = "data-swipe-glow";
export const SWIPE_GLOW_IN_CARD = "card";

// A pixel of the painting in px of the screen. The colour has no detail finer
// than this, and the browser smooths what lies between.
export const SWIPE_GLOW_CELL_PX = 10;

// From the lightest and farthest layer to the darkest at the edge: turquoise,
// the green of the brand and the green of the answers; orange, the red of the
// brand and the red of the answers. All at full density they still leave the
// text on them its contrast of 4.5 (`paintSwipeGlow.test.ts`).
const AGREEING_LAYERS: readonly SwipeGlowLayer[] = [
  { color: [39, 184, 153], density: 0.4, reach: 1.85, seed: 11 },
  { color: [78, 185, 111], density: 0.4, reach: 1.15, seed: 5 },
  { color: [79, 157, 40], density: 0.45, reach: 0.62, seed: 0 },
];

const DISAGREEING_LAYERS: readonly SwipeGlowLayer[] = [
  { color: [248, 157, 55], density: 0.4, reach: 1.85, seed: 11 },
  { color: [229, 76, 60], density: 0.4, reach: 1.15, seed: 5 },
  { color: [221, 45, 53], density: 0.45, reach: 0.62, seed: 0 },
];

export const SWIPE_GLOW_LAYERS: Record<
  SwipeDirection,
  readonly SwipeGlowLayer[]
> = {
  right: AGREEING_LAYERS,
  up: AGREEING_LAYERS,
  left: DISAGREEING_LAYERS,
  down: DISAGREEING_LAYERS,
};

// The most the colour covers of the card, whose text stands right on it. The
// light far parts are left as they are over the page around the card.
export const SWIPE_GLOW_CARD_COVER = 0.52;

// The colour runs after the card, and off the screen slower than it came.
export const SWIPE_GLOW_FOLLOW_SPRING: Spring = { stiffness: 260, damping: 30 };
export const SWIPE_GLOW_EBB_SPRING: Spring = { stiffness: 70, damping: 17 };
export const SWIPE_GLOW_PLACE_SPRING: Spring = { stiffness: 150, damping: 21 };

// The wave at the threshold goes a little too far and comes back.
export const SWIPE_GLOW_SURGE_SPRING: Spring = { stiffness: 190, damping: 13 };
export const SWIPE_GLOW_SURGE_REACH = 0.24;

// How fast the edges flow by themselves, and how much a fast card stirs them.
export const SWIPE_GLOW_DRIFT = 0.35;
export const SWIPE_GLOW_STIR = 0.5;

// What a fast card adds to the way of the colour and takes from its width, per
// strength gained in a second.
export const SWIPE_GLOW_STRETCH = 0.035;

// Below this the colour is gone.
export const SWIPE_GLOW_LEAST = 0.004;

// How far the colour comes when it is a still picture: under reduced motion,
// and in the picture of the option.
export const SWIPE_GLOW_STILL_REACH = 0.5;
