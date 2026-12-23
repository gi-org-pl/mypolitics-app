import type { ResultEntry } from "@/types/results";

// The results that race in the scene, the highest first, with their own
// values.
export interface Race {
  racers: ResultEntry[];
  category?: string; // the category of questions they are counted in
}

// What one answer gives: the same points to every result that agrees.
export interface Award {
  places: readonly number[]; // of the racers, in the order they started
  points: number; // for each of them
}
