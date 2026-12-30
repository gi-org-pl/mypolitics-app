// The lines of a description: two in the column beside the picture, three
// across a phone.
export const DESCRIPTION_LINES = ["w-full", "w-11/12", "w-1/2 md:hidden"];

// Circles in the places of the picture's orientations, the outer ones cut in
// half by its edges: one circle a pitch, the first centred on the left edge.
export const PICTURE_CIRCLES_CLASS_NAME =
  "absolute inset-0 bg-[radial-gradient(circle,rgb(255_255_255/0.18)_calc((var(--row-pitch)-var(--row-gap))/2-0.5px),transparent_calc((var(--row-pitch)-var(--row-gap))/2))] bg-size-[var(--row-pitch)_100%] bg-position-[calc(var(--row-pitch)/-2)_center] bg-repeat-x";
