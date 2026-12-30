// Where the orientations of a row stand in their movement: the first one
// drawn, and whether they are on their way to the next place.
export interface OrientationRowShift {
  offset: number;
  isShifting: boolean;
}

// When a row moves on: after a wait drawn between the two bounds, and with
// a seeded random in a test.
export interface OrientationRowMotionOptions {
  minMs?: number;
  maxMs?: number;
  random?: () => number; // a number in [0, 1)
}

// card: along the bottom of a quiz card of a grid (36 px, 44 px from the
// tablet up). band: along the bottom of a wide band such as the hero of the
// home page (40 px, 52 px from the tablet up). hero: along the bottom of the
// band of one quiz, where it is the picture (72 px, 88 px from the tablet up).
export type OrientationRowSize = "card" | "band" | "hero";
