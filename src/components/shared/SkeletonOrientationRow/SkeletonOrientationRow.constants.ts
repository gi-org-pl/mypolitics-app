import type { OrientationRowSize } from "@/types/orientation-row";

// One circle repeated along the row, one of them in the middle, as the
// orientations of `QuizOrientationRow` stand: a single painted background
// instead of the twenty elements of the real row.
export const CIRCLES_CLASS_NAME =
  "absolute inset-x-0 top-2.5 h-(--row-size) bg-[radial-gradient(circle,rgb(255_255_255/0.18)_calc(var(--row-size)/2-0.5px),transparent_calc(var(--row-size)/2))] bg-size-[var(--row-step)_100%] bg-center bg-repeat-x";

// The row fades out at both sides over the width the real one does.
export const FADE_CLASS_NAMES: Record<OrientationRowSize, string> = {
  card: "mask-x-from-[calc(100%-3rem)] md:mask-x-from-[calc(100%-4.5rem)]",
  band: "mask-x-from-[calc(100%-3.5rem)] md:mask-x-from-[calc(100%-7.5rem)]",
  hero: "mask-x-from-[calc(100%-3.5rem)] md:mask-x-from-[calc(100%-7.5rem)]",
};
