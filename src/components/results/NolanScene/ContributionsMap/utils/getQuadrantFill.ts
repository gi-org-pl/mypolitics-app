import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";
import { getSafeColor } from "@/utils/color/getSafeColor";

import { QUADRANT_FALLBACK_FILL } from "../ContributionsMap.constants";

// The colour a quadrant of the zoomed map is tinted with: the one the record
// sets for it when it passes the colour check, otherwise a neutral grey.
export const getQuadrantFill = (
  quadrants: CompassMapQuadrants | undefined,
  key: keyof CompassMapQuadrants,
): string => getSafeColor(quadrants?.[key]?.color) ?? QUADRANT_FALLBACK_FILL;
