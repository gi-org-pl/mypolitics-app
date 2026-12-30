// The lines of a description: two on a phone and beside the picture, three
// where the column is at its narrowest - a small phone and two cards side by
// side on a laptop - and one on the widest phones.
export const DESCRIPTION_LINES = [
  "w-full",
  "w-11/12 sm:max-md:hidden",
  "w-1/2 min-[360px]:hidden lg:max-[1165px]:flex",
];

// The questions, the times it was solved and the minutes: a featured quiz is
// solved often, so its number is a long one.
export const FACT_WIDTHS = ["w-17", "w-26.5", "w-24"];

// Circles in the places of the picture's orientations, the outer ones cut in
// half by its edges: one circle a pitch, the first centred on the left edge.
export const PICTURE_CIRCLES_CLASS_NAME =
  "absolute inset-0 bg-[radial-gradient(circle,rgb(255_255_255/0.18)_calc((var(--row-pitch)-var(--row-gap))/2-0.5px),transparent_calc((var(--row-pitch)-var(--row-gap))/2))] bg-size-[var(--row-pitch)_100%] bg-position-[calc(var(--row-pitch)/-2)_center] bg-repeat-x";
