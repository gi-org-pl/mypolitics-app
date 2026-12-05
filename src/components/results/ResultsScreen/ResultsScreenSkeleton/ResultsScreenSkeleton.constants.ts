import type { ResultsSkeletonColumnShape } from "./ResultsScreenSkeleton.types";

// A block of the skeleton: a flat shape in the colour of an empty track.
export const SKELETON_BLOCK_CLASS_NAME = "rounded-full bg-gi-ash";

// The same block on the grey band of the header.
export const SKELETON_BAND_BLOCK_CLASS_NAME = "rounded-full bg-gi-dark-ash";

// The cards of the skeleton, by column. The quiz is not read yet, so the
// skeleton cannot know its modules: it draws a shape that most results have -
// axes and a ranking in the first column, the compass and a ranking in the
// second. A narrow sheet shows the two columns one after the other. The bars
// get shorter down a card, as the bars of a ranking do.
export const SKELETON_COLUMNS: ResultsSkeletonColumnShape[] = [
  {
    id: "start",
    cards: [
      { id: "axes", kind: "bars", bars: ["w-full", "w-4/5", "w-3/5"] },
      { id: "ranking", kind: "bars", bars: ["w-full", "w-2/3"] },
    ],
  },
  {
    id: "end",
    cards: [
      { id: "compass", kind: "map" },
      { id: "list", kind: "bars", bars: ["w-full", "w-3/4", "w-1/2"] },
    ],
  },
];
