import type { ResultEntry } from "./results";

export type PoleSide = "start" | "end";

export type PoleValues = Record<PoleSide, number>;

// The results that race in the scene of a ranking, the highest first, each
// with its own value.
export interface Race {
  racers: ResultEntry[];
  category?: string; // the category of questions they are counted in
}
