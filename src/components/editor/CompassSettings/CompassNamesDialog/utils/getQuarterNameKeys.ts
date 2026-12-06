import type { NolanQuadrantKey } from "@/types/results";

import type { CompassNameLevel } from "../CompassNamesDialog.types";
import { toLevelSuffix } from "./toLevelSuffix";

// The names of a corner at a level: the full one and the shorter one for a
// narrow card ("topLeftModerate", "topLeftModerateShort").
export const getQuarterNameKeys = (
  corner: NolanQuadrantKey,
  level: CompassNameLevel,
): { full: string; short: string } => {
  const full = `${corner}${toLevelSuffix(level)}`;

  return { full, short: `${full}Short` };
};
