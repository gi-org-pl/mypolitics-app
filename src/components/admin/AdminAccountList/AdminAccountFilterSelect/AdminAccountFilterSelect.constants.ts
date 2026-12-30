// Athena's select keeps itself as narrow as its text: as a filter it takes
// the width given to it.
export const FILTER_SELECT_WRAPPER_CLASS_NAME =
  "flex w-full flex-col [&>div]:block [&>div]:w-full";

// Athena's select as a filter beside the search, drawn like Athena's search
// field: 46 px high, its type size, its rounding and its faint edge.
export const FILTER_SELECT_CLASS_NAME =
  "h-11.5 w-full rounded-3xl bg-white hover:bg-gi-ash px-4 text-sm leading-5 font-normal ring-1 ring-gi-primary/10 ring-inset hover:ring-gi-primary/33 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi-primary [&>svg]:w-3 [&>svg]:shrink-0";

// The options in the open list, in the type size of the field.
export const FILTER_SELECT_LIST_CLASS_NAME =
  "w-full [&_[role=menuitemradio]]:text-sm";
