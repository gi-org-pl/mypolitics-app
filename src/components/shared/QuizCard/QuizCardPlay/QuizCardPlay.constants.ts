import type { QuizCardLayout } from "../QuizCard.types";

// White on a tile, with a ring of white around it while the card is pointed
// at or focused; in the brand's colour on a phone row, and on a featured
// card at the tile's size with a ring of the brand's colour.
export const PLAY_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-gi-primary ring-0 ring-white/30 transition-shadow duration-200 group-hover:ring-5 group-has-focus-visible:ring-5 forced-colors:border forced-colors:border-[color:LinkText]",
  row: "flex size-10 shrink-0 items-center justify-center rounded-full bg-gi-primary text-white forced-colors:border forced-colors:border-[color:LinkText]",
  featured:
    "flex size-12 shrink-0 items-center justify-center rounded-full bg-gi-primary text-white ring-0 ring-gi-primary/15 transition-shadow duration-200 group-hover:ring-5 group-has-focus-visible:ring-5 forced-colors:border forced-colors:border-[color:LinkText]",
};

// The triangle sits a pixel right of the middle, where it looks centred.
export const ICON_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "ml-0.5 h-4 w-3.5",
  row: "ml-0.5 h-3.5 w-3",
  featured: "ml-0.5 h-4 w-3.5",
};
