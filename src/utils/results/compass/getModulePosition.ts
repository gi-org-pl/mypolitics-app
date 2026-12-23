import type { NolanPosition, ResolvedModule } from "@/types/results";
import { getNolanPosition } from "@/utils/results/getNolanPosition";

// Where a resolved compass places the taker, or null when an axis of it has
// no values.
export const getModulePosition = ({
  horizontal,
  vertical,
}: Pick<
  Extract<ResolvedModule, { type: "nolan_chart" }>,
  "horizontal" | "vertical"
>): NolanPosition | null =>
  getNolanPosition(
    { start: horizontal.start.value, end: horizontal.end.value },
    { start: vertical.start.value, end: vertical.end.value },
  );
