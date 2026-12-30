import { useLingui } from "@lingui/react/macro";
import type { AxisScale } from "@/types/axis";
import { getLeadName } from "@/utils/results/multi-axis/getLeadName";
import { toSingleLine } from "@/utils/text/toSingleLine";
import type { AxisGroup } from "../MultiAxisChart.types";

export const useGroupName = (group: AxisGroup, scale?: AxisScale): string => {
  const { t } = useLingui();

  const [headline] = group.axes;
  const startName = toSingleLine(headline.start?.orientation?.name);
  const endName = toSingleLine(headline.end?.orientation?.name);
  const tieName =
    startName && endName ? t`${startName} / ${endName}` : startName || endName;

  return toSingleLine(group.name) || getLeadName(headline, scale) || tieName;
};
