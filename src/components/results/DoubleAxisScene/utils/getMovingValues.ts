import { UNTOUCHED_VALUES } from "@/constants/module-scene";
import type { PoleValues } from "@/types/module-scene";

// Where the sides of an axis stand on their way from the middle to the
// result, after the given part of its points.
export const getMovingValues = (
  own: PoleValues,
  progress: number,
): PoleValues => {
  const move = (from: number, to: number) => from + (to - from) * progress;

  return {
    start: move(UNTOUCHED_VALUES.start, own.start),
    end: move(UNTOUCHED_VALUES.end, own.end),
  };
};
