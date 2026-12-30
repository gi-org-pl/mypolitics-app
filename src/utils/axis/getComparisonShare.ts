import {
  DEFAULT_AXIS_SCALE,
  MAX_AXIS_VALUE,
  MIN_AXIS_VALUE,
} from "@/constants/axis";
import type { AxisComparisonEntry, AxisScale, AxisShare } from "@/types/axis";
import { clamp } from "@/utils/number/clamp";
import { isNumber } from "@/utils/number/isNumber";

import { getAxisShares } from "./getAxisShares";

// Where somebody else stands on a bar: at the number the bar would show for
// them. On a proportional bar with two sides that takes points on either
// side; without them there is no place, and nothing is returned.
export const getComparisonShare = (
  { value, endValue }: AxisComparisonEntry,
  isDoubleSided: boolean,
  scale: AxisScale = DEFAULT_AXIS_SCALE,
): AxisShare | null => {
  if (isDoubleSided && scale === "proportional") {
    return getAxisShares(value, endValue)?.start ?? null;
  }

  if (!isNumber(value)) return null;

  const ownValue = clamp(value, MIN_AXIS_VALUE, MAX_AXIS_VALUE);

  return { value: ownValue, displayValue: Math.round(ownValue) };
};
