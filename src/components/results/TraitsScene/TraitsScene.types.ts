import type { OrientationAnswer } from "@/types/module-scene";
import type { Orientation } from "@/types/orientation";

// One trait as the scene explains it.
export interface TraitView {
  orientation: Orientation & { name: string }; // the name is on one line
  isEarned: boolean;
  parts: OrientationAnswer[]; // of each of its questions, the ones short of points first; empty = the result has no answers
  shares: number[]; // how full each part of its ring is, 0-1: one of every question, or one for all of them
}
