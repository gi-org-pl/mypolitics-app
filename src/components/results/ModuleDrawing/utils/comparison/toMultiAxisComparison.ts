import type { Orientation } from "@/types/orientation";
import { isNumber } from "@/utils/number/isNumber";
import type {
  ModuleComparisonOf,
  ResolvedModuleOf,
} from "../../ModuleDrawing.types";

// The values of the other side at both ends of every axis, by axis. An axis
// without the start-side one is left out.
export const toMultiAxisComparison = (
  { groups }: ResolvedModuleOf<"multi_axis">,
  orientation: Orientation,
): ModuleComparisonOf<"multi_axis"> => ({
  orientation,
  values: Object.fromEntries(
    groups.flatMap(({ axes }) =>
      axes.flatMap(({ id, start, end }) =>
        isNumber(start.value)
          ? [[id, { value: start.value, endValue: end.value }]]
          : [],
      ),
    ),
  ),
});
