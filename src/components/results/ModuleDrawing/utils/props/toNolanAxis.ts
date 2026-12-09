import type { NolanAxis } from "@/components/results/NolanChart/NolanChart.types";
import type { ResolvedCompassAxis } from "@/types/results";

import type { NolanAxisDirection } from "../../ModuleDrawing.types";

// An axis of the map: its name, and its two poles, each with the names of a
// lean towards it and, where the axis has them, the shown orientations of
// its side. Those names are the labels of the record, by slot:
// "<direction><Start|End><Moderate|Extreme>". A slot that is missing leaves
// the map to its own wording.
export const toNolanAxis = (
  { name, start, end, members }: ResolvedCompassAxis,
  direction: NolanAxisDirection,
  labels: Record<string, string>,
): NolanAxis => ({
  name: name ?? "",
  start: {
    entry: start,
    names: {
      moderate: labels[`${direction}StartModerate`],
      extreme: labels[`${direction}StartExtreme`],
    },
    ...(members ? { members: members.start } : {}),
  },
  end: {
    entry: end,
    names: {
      moderate: labels[`${direction}EndModerate`],
      extreme: labels[`${direction}EndExtreme`],
    },
    ...(members ? { members: members.end } : {}),
  },
});
