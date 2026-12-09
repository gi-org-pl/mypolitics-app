import type { HomeQuizzesTileArrowSize } from "./HomeQuizzesTileArrow.types";

// The round mark in the brand's colour, as the play mark of the quiz cards,
// with a ring while the tile is pointed at or focused.
export const ARROW_CLASS_NAMES: Record<HomeQuizzesTileArrowSize, string> = {
  card: "size-12 ring-0 ring-gi-primary/15 transition-shadow duration-200 group-hover:ring-5 group-focus-visible:ring-5",
  row: "size-10",
};

export const ICON_CLASS_NAMES: Record<HomeQuizzesTileArrowSize, string> = {
  card: "size-5",
  row: "size-4",
};
