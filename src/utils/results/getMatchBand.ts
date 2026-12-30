import { MATCH_FROM, PARTIAL_MATCH_FROM } from "@/constants/results";
import { isNumber } from "@/utils/number/isNumber";

import { getShownMatch } from "./getShownMatch";

export type MatchBand = "none" | "partial" | "match";

export const getMatchBand = (value?: number): MatchBand => {
  if (!isNumber(value)) return "none";

  const shown = getShownMatch(value);

  if (shown >= MATCH_FROM) return "match";
  if (shown >= PARTIAL_MATCH_FROM) return "partial";

  return "none";
};
