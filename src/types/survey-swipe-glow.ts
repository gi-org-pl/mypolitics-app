import type { SpringState, SwipeDirection, SwipePoint } from "./survey-swipe";

export type RgbColor = readonly [red: number, green: number, blue: number];

// One layer of the colour. The layers lie over one another, each with an
// uneven edge of its own.
export interface SwipeGlowLayer {
  color: RgbColor;
  density: number; // 0-1, at the edge of the screen
  reach: number; // how far it goes, against the others
  seed: number; // where in the noise its edge is taken from
}

// The colour spilt from one side, as it is painted.
export interface SwipeGlow {
  direction: SwipeDirection;
  density: number; // 0-1
  reach: number; // 0-1, how far in it comes
  place: number; // 0-1, where along the side it comes to the finger
  width: number; // of what comes to the finger, 1 at rest
  tilt: number; // -1 to 1, how far towards the end of the side it leans
  drift: number; // how far its edges have flowed
}

// What the colour of a side is told by the moving card.
export interface SwipeGlowTarget {
  direction: SwipeDirection;
  strength: number; // 0-1
  point: SwipePoint; // the finger, or what stands for it, on the screen (px)
  tilt: number; // -1 to 1, how slanted the way of the finger is
  isArmed: boolean; // letting go would give the answer
}

// The colour of one side on its springs, which run a little behind the card.
export interface SwipeGlowState {
  strength: SpringState;
  place: SpringState;
  tilt: SpringState;
  surge: SpringState; // 0-1, the wave of the threshold
  drift: number;
}

export interface SwipeGlowControl {
  follow: (target: SwipeGlowTarget) => void;
  ebb: () => void; // the colour runs back off the screen by itself
  showAll: () => void; // all four sides, as a still picture
  clear: () => void;
}
