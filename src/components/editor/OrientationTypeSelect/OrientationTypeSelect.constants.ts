// Athena's select keeps itself as narrow as its text: as a field of the
// orientation form it takes the form's width.
export const TYPE_SELECT_WRAPPER_CLASS_NAME =
  "flex w-full flex-col [&>div]:block [&>div]:w-full";

// Athena's select as a field of the orientation form: 48 px, white, with a
// grey edge, the icon beside the kind's name in regular type.
export const TYPE_SELECT_CLASS_NAME =
  "h-12 w-full rounded-2xl bg-white px-4 text-base leading-5 font-normal ring-1 ring-gi-light-gray-dark ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi-primary [&>svg]:w-3 [&>svg]:shrink-0";

// The kinds in the open list, in the field's type size.
export const TYPE_SELECT_LIST_CLASS_NAME =
  "w-full [&_[role=menuitemradio]]:text-base";
