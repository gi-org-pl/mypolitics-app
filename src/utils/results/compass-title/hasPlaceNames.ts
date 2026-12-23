import type { NolanQuadrants } from "@/components/results/NolanChart/NolanChart.types";
import { toSingleLine } from "@/utils/text/toSingleLine";

// Whether any place of the compass, a quadrant or its centre, has a name.
export const hasPlaceNames = (
  quadrants: Partial<NolanQuadrants> | undefined,
  centreName?: string,
): boolean =>
  [
    centreName,
    ...Object.values(quadrants ?? {}).flatMap(({ names }) =>
      Object.values(names ?? {}),
    ),
  ].some((name) => toSingleLine(name) !== "");
