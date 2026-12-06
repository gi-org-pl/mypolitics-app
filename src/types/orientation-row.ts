// Where the orientations of a row stand in their movement: the first one
// drawn, and whether they are on their way to the next place.
export interface OrientationRowShift {
  offset: number;
  isShifting: boolean;
  isLit: boolean; // in full colour: while moving and shortly after
}
