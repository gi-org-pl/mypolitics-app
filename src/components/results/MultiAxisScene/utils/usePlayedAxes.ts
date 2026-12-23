import { useLingui } from "@lingui/react/macro";

import type { ResolvedAxisGroup } from "@/types/results";
import { hasBothValues } from "@/utils/results/hasBothValues";
import { getDrawnGroups } from "@/utils/results/multi-axis/getDrawnGroups";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { MAX_AXES } from "../MultiAxisScene.constants";
import type { PlayedAxis } from "../MultiAxisScene.types";

// The axes the scene draws: the first of every group, as the closed card
// shows them, or the axes of the only group there is. An axis without a
// percent on both sides is left out. An axis is called by its group, or by
// its two sides.
export const usePlayedAxes = (
  groups: readonly ResolvedAxisGroup[],
): PlayedAxis[] => {
  const { t } = useLingui();
  const drawn = getDrawnGroups([...groups]);
  const rows =
    drawn.length > 1
      ? drawn.flatMap(({ name, axes }) =>
          axes
            .filter(hasBothValues)
            .slice(0, 1)
            .map((axis) => ({ title: name, axis })),
        )
      : drawn.flatMap(({ axes }) =>
          axes
            .filter(hasBothValues)
            .map((axis) => ({ title: undefined, axis })),
        );

  return rows.slice(0, MAX_AXES).map(({ title, axis }) => {
    const startName = toSingleLine(axis.start.orientation.name);
    const endName = toSingleLine(axis.end.orientation.name);

    return {
      ...axis,
      title,
      label: toSingleLine(title) || t`${startName} / ${endName}`,
    };
  });
};
