import { MAX_CONFIDENCE, MIN_CONFIDENCE } from "@/constants/results";
import { clamp } from "@/utils/number/clamp";

// The percent a match is shown as. What the match counts as is decided on it,
// so that the words never disagree with the number beside them.
export const getShownMatch = (value: number): number =>
  Math.round(clamp(value, MIN_CONFIDENCE, MAX_CONFIDENCE));
