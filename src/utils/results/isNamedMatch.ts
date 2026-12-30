import { DEFAULT_LOW_MATCH, NAMED_MATCH_FROM } from "@/constants/results";
import type { ResultModuleLowMatch } from "@/types/results";

import { getShownMatch } from "./getShownMatch";

// Whether a result names the orientation it is closest to: from a weak match
// up, or from where its module is set to.
export const isNamedMatch = (
  value: number,
  lowMatch: ResultModuleLowMatch = DEFAULT_LOW_MATCH,
): boolean => getShownMatch(value) >= NAMED_MATCH_FROM[lowMatch];
