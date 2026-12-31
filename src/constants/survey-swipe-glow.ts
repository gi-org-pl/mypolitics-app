import type { Spring, SwipeDirection } from "@/types/survey-swipe";
import type { SwipeGlowLayer } from "@/types/survey-swipe-glow";

// The canvas the colour is painted on.
export const SWIPE_GLOW_ATTRIBUTE = "data-swipe-glow";

// The way (against that of an answer) the colour goes on growing for.
export const SWIPE_GLOW_WAY = 1.5;

// A pixel of the painting in px of the screen. The colour has no detail finer
// than this, and the browser smooths what lies between.
export const SWIPE_GLOW_CELL_PX = 10;

// From the lightest and farthest layer to the darkest at the edge: turquoise,
// the green of the brand and the green of the answers; orange, the red of the
// brand and the red of the answers. The reds are taken lighter and paler than
// those of the brand: at the same strength a red looks heavier than a green.
const AGREEING_LAYERS: readonly SwipeGlowLayer[] = [
  { color: [39, 184, 153], density: 0.4, reach: 1.5, seed: 11 },
  { color: [78, 185, 111], density: 0.4, reach: 1.1, seed: 5 },
  { color: [79, 157, 40], density: 0.45, reach: 0.62, seed: 0 },
];

const DISAGREEING_LAYERS: readonly SwipeGlowLayer[] = [
  { color: [248, 172, 96], density: 0.36, reach: 1.5, seed: 11 },
  { color: [238, 116, 102], density: 0.36, reach: 1.1, seed: 5 },
  { color: [230, 90, 90], density: 0.42, reach: 0.62, seed: 0 },
];

// A milder answer has the same colours, paler and shorter.
const toMilder = (layers: readonly SwipeGlowLayer[]) =>
  layers.map((layer) => ({
    ...layer,
    density: layer.density * 0.42,
    reach: layer.reach * 0.8,
  }));

export const SWIPE_GLOW_LAYERS: Record<
  SwipeDirection,
  readonly SwipeGlowLayer[]
> = {
  right: toMilder(AGREEING_LAYERS),
  up: AGREEING_LAYERS,
  left: toMilder(DISAGREEING_LAYERS),
  down: DISAGREEING_LAYERS,
};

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
