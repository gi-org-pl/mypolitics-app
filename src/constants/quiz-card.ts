import type { QuizCardLayout } from "@/components/shared/QuizCard/QuizCard.types";

// The measures of the quiz cards and of the grids they stand in, shared by
// the cards and their skeletons (`QuizCardSkeleton`), so that the place held
// for a card is exactly the place the card takes. A card adds to them only
// what does not change its size: its link, its shadow, its movement.

// The columns of a list of quizzes, and the two columns of the featured ones.
export const QUIZ_GRID_CLASS_NAME =
  "grid w-full grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-3";
export const QUIZ_FEATURED_GRID_CLASS_NAME =
  "grid w-full grid-cols-1 gap-4 lg:grid-cols-2";

// The widths each card of a list is for, where both are drawn and CSS shows
// the one that fits (`PHONE_MEDIA_QUERY` ends where `md` starts).
export const QUIZ_GRID_LAYOUT_CLASS_NAMES: Record<
  Extract<QuizCardLayout, "row" | "tile">,
  string
> = {
  row: "size-full md:hidden",
  tile: "size-full max-md:hidden",
};

// The line of the title and the play mark.
export const QUIZ_CARD_HEAD_CLASS_NAME =
  "flex min-h-12 items-center justify-between gap-3";

// The name wraps rather than being cut: 24/32 px on a tile from the tablet
// up, 20/28 px below, 16/22 px on a phone row, 20/28 px on a featured card.
export const QUIZ_CARD_TITLE_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "min-w-0 font-(family-name:--font-family-poppins) text-xl leading-7 font-bold wrap-break-word md:text-2xl md:leading-8",
  row: "min-w-0 font-(family-name:--font-family-poppins) text-base leading-5.5 font-bold wrap-break-word",
  featured:
    "min-w-0 font-(family-name:--font-family-poppins) text-xl leading-7 font-bold wrap-break-word",
};

// The facts: chips pinned to the bottom of the text, small lines on a phone
// row.
export const QUIZ_CARD_FACTS_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "mt-auto flex flex-wrap gap-2",
  row: "flex flex-wrap gap-x-3 gap-y-1",
  featured: "mt-auto flex flex-wrap gap-1.5 md:gap-2",
};

export const QUIZ_TILE_CLASS_NAME =
  "relative isolate flex size-full flex-col overflow-hidden rounded-3xl";
export const QUIZ_TILE_BODY_CLASS_NAME =
  "relative flex flex-1 flex-col gap-3.5 px-5 pt-5 md:gap-4 md:px-6 md:pt-6";
// Under the text, where pictures peek from the bottom edge.
export const QUIZ_TILE_PEEK_SPACE_CLASS_NAME = "pb-2.5 md:pb-3";

export const QUIZ_ROW_CLASS_NAME =
  "relative isolate flex w-full items-center gap-3 rounded-[20px] bg-gi-ash py-2 pr-3 pl-2";
export const QUIZ_ROW_TEXT_CLASS_NAME = "flex min-w-0 flex-1 flex-col gap-1";

export const QUIZ_FEATURED_CLASS_NAME =
  "relative isolate flex size-full flex-col overflow-hidden rounded-3xl border border-gi-dark-ash bg-gi-ash md:flex-row";
export const QUIZ_FEATURED_PICTURE_CLASS_NAME =
  "@container relative block h-30 w-full shrink-0 overflow-hidden bg-mp-dark-teal md:h-auto md:min-h-50 md:w-[42%] md:max-w-80";
// The orientations of the picture stand in places of one pitch each, a share
// of its width (`cqw`): a third from the tablet up and a quarter on a phone.
// An orientation is the pitch less the gap.
export const QUIZ_FEATURED_PITCH_CLASS_NAME =
  "[--row-gap:13.5px] [--row-pitch:calc(100cqw/4)] md:[--row-gap:11px] md:[--row-pitch:calc(100cqw/3)]";
export const QUIZ_FEATURED_TEXT_CLASS_NAME =
  "flex min-w-0 flex-1 flex-col gap-2.5 p-5";
export const QUIZ_FEATURED_DETAILS_CLASS_NAME = "flex flex-1 flex-col gap-4";
export const QUIZ_FEATURED_DESCRIPTION_CLASS_NAME = "text-base leading-5.5";
