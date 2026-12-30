import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import type { NolanChartProps } from "@/components/results/NolanChart/NolanChart.types";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import { toNolanAxis } from "./toNolanAxis";
import { toNolanQuadrant } from "./toNolanQuadrant";

// The two axes with their names, and the labels and colours of the record by
// slot: into the names of the poles, the four corners and the middle. How the
// answers built the position and the region of the position go along when
// the module has them, and so do the words of the quiz's author.
export const toNolanChartProps = ({
  horizontal,
  vertical,
  labels,
  colors,
  contributions,
  region,
  description,
  axisScale,
}: ResolvedModuleOf<"nolan_chart">): NolanChartProps => ({
  horizontal: toNolanAxis(horizontal, "horizontal", labels),
  vertical: toNolanAxis(vertical, "vertical", labels),
  quadrants: {
    topLeft: toNolanQuadrant("topLeft", labels, colors),
    topRight: toNolanQuadrant("topRight", labels, colors),
    bottomLeft: toNolanQuadrant("bottomLeft", labels, colors),
    bottomRight: toNolanQuadrant("bottomRight", labels, colors),
  },
  centreName: labels.centre,
  ...(contributions ? { contributions } : {}),
  ...(region ? { region } : {}),
  note: toTrimmedText(description),
  axisScale,
});
