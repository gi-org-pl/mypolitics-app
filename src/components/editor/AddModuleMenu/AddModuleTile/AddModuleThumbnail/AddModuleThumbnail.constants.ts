import type { DrawnModuleType } from "@/types/results";

// The frame of an illustration that would not fit the height of a thumbnail
// at the thumbnail's width: the compass is square, so it is drawn as a small
// map in the middle. The sizes are those of the thumbnail before it is
// scaled down to half.
export const THUMBNAIL_FRAMES: Partial<Record<DrawnModuleType, string>> = {
  nolan_chart: "w-30",
};
