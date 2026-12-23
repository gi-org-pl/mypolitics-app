import type { NolanPole } from "@/components/results/NolanChart/NolanChart.types";
import type { ResultEntry } from "@/types/results";

// The entry a row's bar draws for a pole: the pole's orientation and value,
// in the colour the row gives the side, with its cap showing the arrow of
// the side's direction in place of the orientation's own image or avatar.
// The orientation itself is left as it is.
export const getRowEntry = (
  pole: NolanPole,
  iconUrl: string,
  color?: string,
): ResultEntry => ({
  ...pole.entry,
  orientation: {
    ...pole.entry.orientation,
    color,
    imageUrl: iconUrl,
    avatar: undefined,
  },
});
