import {
  DEFAULT_AXIS_SCALE,
  MAX_AXIS_VALUE,
  MIN_AXIS_VALUE,
} from "@/constants/axis";
import type { AxisScale, AxisShare } from "@/types/axis";
import { clamp } from "@/utils/number/clamp";
import { isNumber } from "@/utils/number/isNumber";

// What the two sides of an axis show in proportion: each side's part of the
// two percents together. The greater part is rounded and the lesser one takes
// the rest, so the two whole numbers always add up to 100. Nothing when the
// sides show their own percents instead: on a separate scale, without the
// percent of a side, or with no points on either.
export const getAxisShares = (
  start?: number,
  end?: number,
  scale: AxisScale = DEFAULT_AXIS_SCALE,
): Record<"start" | "end", AxisShare> | null => {
  if (scale !== "proportional" || !isNumber(start) || !isNumber(end)) {
    return null;
  }

  const startValue = clamp(start, MIN_AXIS_VALUE, MAX_AXIS_VALUE);
  const endValue = clamp(end, MIN_AXIS_VALUE, MAX_AXIS_VALUE);
  const total = startValue + endValue;

  if (total === 0) return null;

  const startShare = (startValue * MAX_AXIS_VALUE) / total;
  const endShare = (endValue * MAX_AXIS_VALUE) / total;
  const shownStart =
    startShare >= endShare
      ? Math.round(startShare)
      : MAX_AXIS_VALUE - Math.round(endShare);

  return {
    start: { value: startShare, displayValue: shownStart },
    end: { value: endShare, displayValue: MAX_AXIS_VALUE - shownStart },
  };
};
