export type SwipeAxis = "x" | "y";

export type SwipeDirection = "right" | "left" | "up" | "down";

export interface SwipePoint {
  x: number;
  y: number;
}

export interface SwipeSample extends SwipePoint {
  time: number; // ms
}

// A value on a spring: where it is and how fast it moves.
export interface SpringState {
  position: number; // px
  velocity: number; // px/s
}

export interface Spring {
  stiffness: number;
  damping: number;
}

// The card at rest, on the screen (px).
export interface SwipeRest extends SwipePoint {
  width: number;
  height: number;
}

// One frame of the moving card.
export interface SwipeFrame {
  x: number; // px
  y: number; // px
  degrees: number;
  scale: number;
  opacity: number;
  direction: SwipeDirection; // the side that is coloured, and whose answer fills
  glow: number; // 0-1, the colour of that side
  fill: number; // 0-1, how much of its answer is filled
}

// The moving card. Every call takes over from the one before, wherever the
// card is.
export interface SwipeMotion {
  hold: () => boolean; // stop where it is, under a finger; whether it was caught on its way
  getOffset: () => SwipePoint;
  moveTo: (offset: SwipePoint, axis: SwipeAxis, lean: number) => void;
  springBack: (velocity?: SwipePoint) => void;
  leave: (
    direction: SwipeDirection,
    velocity: SwipePoint,
    onGone: () => void,
  ) => void;
  demonstrate: () => void;
  dispose: () => void; // a card on its way in still arrives
}
