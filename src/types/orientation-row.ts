// Where the orientations of a row stand in their movement: the first one
// drawn, and whether they are on their way to the next place.
export interface OrientationRowShift {
  offset: number;
  isShifting: boolean;
  isLit: boolean; // in full colour: while moving and shortly after
}

// When a row moves on: after a wait drawn between the two bounds, and with
// a seeded random in a test.
export interface OrientationRowMotionOptions {
  minMs?: number;
  maxMs?: number;
  random?: () => number; // a number in [0, 1)
}
