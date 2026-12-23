import { useLingui } from "@lingui/react/macro";
import type { AxisPair } from "@/components/results/MultiAxisChart/MultiAxisChart.types";
import { isNumber } from "@/utils/number/isNumber";
import { getAxisLead } from "@/utils/results/getAxisLead";
import { getLeadName } from "./getLeadName";

// Who leads the axis, for its heading: the leading orientation, or that the
// sides are equal. Blank when the leading orientation has no name, or when a
// side has no result, since nothing was compared then.
export const useLeadTitle = (axis: AxisPair): string => {
  const { t } = useLingui();
  const start = axis.start?.value;
  const end = axis.end?.value;
  const isTied =
    isNumber(start) && isNumber(end) && getAxisLead(start, end) === null;

  return isTied ? t`Remis` : getLeadName(axis);
};
