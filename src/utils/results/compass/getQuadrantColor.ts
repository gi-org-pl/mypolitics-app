import type { NolanQuadrants } from "@/components/results/NolanChart/NolanChart.types";
import type { NolanPosition } from "@/types/results";
import { getSafeColor } from "@/utils/color/getSafeColor";

export const getQuadrantColor = (
  quadrants: Partial<NolanQuadrants> | undefined,
  position: NolanPosition | null,
): string | undefined =>
  position ? getSafeColor(quadrants?.[position.quadrant]?.color) : undefined;
