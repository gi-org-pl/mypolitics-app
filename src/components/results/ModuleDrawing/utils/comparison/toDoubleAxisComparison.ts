import type { Orientation } from "@/types/orientation";

import type {
  ModuleComparisonOf,
  ResolvedModuleOf,
} from "../../ModuleDrawing.types";
import { toComparisonEntry } from "./toComparisonEntry";

// The values of the other party at both ends of the same axis. Without the
// start-side one there is nothing to lay over the bar.
export const toDoubleAxisComparison = (
  { axis }: ResolvedModuleOf<"double_axis">,
  orientation: Orientation,
): ModuleComparisonOf<"double_axis"> => {
  const entry = toComparisonEntry(orientation, axis.start.value);

  return entry && { ...entry, endValue: axis.end.value };
};
