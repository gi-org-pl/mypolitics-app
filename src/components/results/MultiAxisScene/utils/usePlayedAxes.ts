import { useLingui } from "@lingui/react/macro";

import type { ResolvedAxisGroup } from "@/types/results";
import { getDrawnGroups } from "@/utils/results/multi-axis/getDrawnGroups";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { MAX_AXES } from "../MultiAxisScene.constants";
import type { PlayedAxis } from "../MultiAxisScene.types";

// The axes the scene draws: the first of every group, as the closed card
// shows them, or the axes of the only group there is. An axis is called by
// its group, by its own name, or by its two sides.
export const usePlayedAxes = (
  groups: readonly ResolvedAxisGroup[],
): PlayedAxis[] => {
  const { t } = useLingui();
  const drawn = getDrawnGroups([...groups]);
  const rows =
    drawn.length > 1
      ? drawn.map(({ name, axes }) => ({ title: name, axis: axes[0] }))
      : drawn.flatMap(({ axes }) =>
          axes.map((axis) => ({ title: undefined, axis })),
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
