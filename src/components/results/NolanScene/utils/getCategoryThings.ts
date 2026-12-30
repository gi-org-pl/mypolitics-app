import type { PickerThing } from "@/components/results/ThingPicker/ThingPicker.types";
import type { ResolvedCategoryArrow } from "@/types/results";

// The categories to pick, numbered as their arrows on the map. One that
// hardly moved the point has no arrow, so it has no number, and one with no
// question for the compass is not there.
export const getCategoryThings = (
  arrows: readonly ResolvedCategoryArrow[],
): PickerThing[] =>
  arrows
    .filter(({ kind }) => kind !== "none")
    .map(({ categoryId, categoryName, color, number }) => ({
      id: categoryId,
      name: categoryName,
      color,
      number: number ?? undefined,
      hasPicture: number !== null,
      isMissing: number === null,
    }));
