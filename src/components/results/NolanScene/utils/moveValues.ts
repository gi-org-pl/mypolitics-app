import { MAX_AXIS_VALUE } from "@/constants/axis";
import type { NolanAxisValues } from "@/types/results";
import { clamp } from "@/utils/number/clamp";
import { isNumber } from "@/utils/number/isNumber";

// The two percents of an axis when its point stands at `coordinate` (-1 to
// 1): the difference of the two is the coordinate, by the rule of the map,
// and together they stay as close to the person's own as that allows. An
// axis without values shares one hundred.
export const moveValues = (
  own: NolanAxisValues,
  coordinate: number,
): Required<NolanAxisValues> => {
  const difference = coordinate * MAX_AXIS_VALUE;
  const ownSum =
    isNumber(own.start) && isNumber(own.end)
      ? own.start + own.end
      : MAX_AXIS_VALUE;
  const sum = clamp(
    ownSum,
    Math.abs(difference),
    2 * MAX_AXIS_VALUE - Math.abs(difference),
  );

  return { start: (sum - difference) / 2, end: (sum + difference) / 2 };
};
