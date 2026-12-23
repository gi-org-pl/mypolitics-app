import type { ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";

interface AxisSides {
  start: Pick<ResultEntry, "value">;
  end: Pick<ResultEntry, "value">;
}

// Whether an axis has a percent on both of its sides.
export const hasBothValues = ({ start, end }: AxisSides): boolean =>
  isNumber(start.value) && isNumber(end.value);
