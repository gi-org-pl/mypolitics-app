// Athena's select keeps itself as narrow as its text: as a filter it takes
// the width given to it.
export const FILTER_SELECT_WRAPPER_CLASS_NAME =
  "flex w-full flex-col [&>div]:block [&>div]:w-full";

// Athena's select as a filter beside the search: as tall as the search
// field, white, with a grey edge.
export const FILTER_SELECT_CLASS_NAME =
  "h-12 w-full rounded-2xl bg-white px-4 text-base leading-5 font-normal ring-1 ring-gi-light-gray-dark ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi-primary [&>svg]:w-3 [&>svg]:shrink-0";

// The options in the open list, in the field's type size.
export const FILTER_SELECT_LIST_CLASS_NAME =
  "w-full [&_[role=menuitemradio]]:text-base";
