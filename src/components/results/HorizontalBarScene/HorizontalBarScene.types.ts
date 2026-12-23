// What one answer gives: the same points to every result that agrees.
export interface Award {
  places: readonly number[]; // of the racers, in the order they started
  points: number; // for each of them
}
