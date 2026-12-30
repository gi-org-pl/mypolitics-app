import type { PickerThing } from "@/components/results/ThingPicker/ThingPicker.types";
import type { PoleSide } from "@/types/module-scene";
import type { ResolvedAxis } from "@/types/results";

// The two sides of an axis as they are picked, in the order of the bar.
export const getPoleThings = (
  axis: Pick<ResolvedAxis, PoleSide>,
  names: Record<PoleSide, string>,
): PickerThing[] =>
  (["start", "end"] as const).map((side) => {
    const { imageUrl, color, avatar } = axis[side].orientation;

    return { id: side, name: names[side], imageUrl, color, avatar };
  });
