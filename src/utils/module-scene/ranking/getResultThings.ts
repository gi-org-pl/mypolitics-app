import type { PickerThing } from "@/components/results/ThingPicker/ThingPicker.types";
import type { RankedResult } from "@/types/module-scene";

// The results of a ranking as they are picked, in its order.
export const getResultThings = (
  results: readonly RankedResult[],
): PickerThing[] =>
  results.map(({ orientation: { id, imageUrl, color, avatar }, name }) => ({
    id,
    name,
    imageUrl,
    color,
    avatar,
  }));
