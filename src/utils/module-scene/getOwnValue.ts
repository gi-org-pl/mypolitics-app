import type { ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";

// The person's own percent a scene starts from. A scene never makes one up:
// without it the scene fails, and its dialog falls back to an explanation in
// words.
export const getOwnValue = ({ value }: Pick<ResultEntry, "value">): number => {
  if (!isNumber(value)) throw new Error("A scene has no value to start from");

  return value;
};
