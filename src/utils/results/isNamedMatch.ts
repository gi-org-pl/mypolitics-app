import type { ResultModuleLowMatch } from "@/types/results";

import { getMatchBand } from "./getMatchBand";

// Whether a result names the orientation it is closest to: once the value is
// a partial match at least, or below that when its header is set to name it
// all the same.
export const isNamedMatch = (
  value: number,
  lowMatch: ResultModuleLowMatch = "no_match",
): boolean => getMatchBand(value) !== "none" || lowMatch === "named";
