import { useLingui } from "@lingui/react/macro";

import type { OrientationChipProps } from "@/components/shared/OrientationChip/OrientationChip.types";
import type { AxisScale } from "@/types/axis";
import type { ResultEntry } from "@/types/results";
import { getShownAxisLead } from "@/utils/results/getShownAxisLead";
import { hasOrientationTitle } from "@/utils/results/hasOrientationTitle";
import { toSingleLine } from "@/utils/text/toSingleLine";

export interface DoubleAxisTitle {
  name: string;
  chip?: OrientationChipProps;
}

export const useDoubleAxisTitle = (
  start: ResultEntry,
  end: ResultEntry,
  scale?: AxisScale,
): DoubleAxisTitle => {
  const { t } = useLingui();

  const lead = getShownAxisLead(start.value, end.value, scale);

  if (lead !== null) {
    const { orientation } = { start, end }[lead];
    const name = toSingleLine(orientation.name);

    return {
      name,
      chip: hasOrientationTitle(orientation)
        ? {
            name,
            imageUrl: orientation.imageUrl,
            color: orientation.color,
            avatar: orientation.avatar,
            look: "emphasised",
          }
        : undefined,
    };
  }

  const startName = toSingleLine(start.orientation.name);
  const endName = toSingleLine(end.orientation.name);
  const tieName = t`Remis`;

  if (!startName || !endName) {
    return { name: tieName, chip: { name: tieName, look: "neutral" } };
  }

  return {
    name: t`${startName} / ${endName}`,
    chip: {
      name: startName,
      secondName: endName,
      shortName: tieName,
      look: "neutral",
    },
  };
};
