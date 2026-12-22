import type { NolanChartProps } from "@/components/results/NolanChart/NolanChart.types";
import { SIDE_ARROW_ICONS } from "@/constants/compass";
import type {
  NolanAxisDirection,
  NolanPosition,
  ResultEntry,
} from "@/types/results";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { getPoleName } from "./getPoleName";
import { getQuadrantColor } from "./getQuadrantColor";
import { getRowEntry } from "./getRowEntry";
import { getRowSideColor } from "./getRowSideColor";

export interface CompassRow {
  direction: NolanAxisDirection;
  name: string;
  leadName: string; // blank = the position is in the middle of the axis, or the quiz has no name for it
  start: ResultEntry;
  end: ResultEntry;
}

// The two axes of a compass as bars, drawn as the opened compass of the
// result draws them: the side the position leans to in the colour of its
// quadrant, and arrows for caps, each pointing where its side lies on the
// map.
export const getCompassRows = (
  {
    horizontal,
    vertical,
    quadrants,
  }: Pick<NolanChartProps, "horizontal" | "vertical" | "quadrants">,
  position: NolanPosition | null,
): CompassRow[] => {
  const color = getQuadrantColor(quadrants, position);

  return (
    [
      ["horizontal", horizontal, position?.x],
      ["vertical", vertical, position?.y],
    ] as const
  ).map(([direction, axis, coordinate]) => {
    const lean = position?.poles[direction];
    const icons = SIDE_ARROW_ICONS[direction];

    return {
      direction,
      name: toSingleLine(axis.name),
      leadName: getPoleName(axis, lean, coordinate),
      start: getRowEntry(
        axis.start,
        icons.start,
        getRowSideColor("start", lean, color),
      ),
      end: getRowEntry(
        axis.end,
        icons.end,
        getRowSideColor("end", lean, color),
      ),
    };
  });
};
