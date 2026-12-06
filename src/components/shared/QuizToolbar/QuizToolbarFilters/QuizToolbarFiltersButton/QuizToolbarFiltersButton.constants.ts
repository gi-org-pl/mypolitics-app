// A 40 px control like the rest of the toolbar: from the tablet up a pill
// with the icon and "Filtry"; on a phone a round icon button. With options
// chosen it is filled with the brand's colour.
export const BUTTON_CLASS_NAME =
  "relative flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border text-sm leading-5 font-bold transition-colors duration-200 max-md:w-10 md:px-3.5";

export const ACTIVE_BUTTON_CLASS_NAME =
  "border-gi-primary bg-gi-primary text-white forced-colors:border-3";

export const IDLE_BUTTON_CLASS_NAME =
  "border-gi-primary/20 bg-white text-gi-primary hover:bg-gi-ash";

// The number of chosen options: a white disc beside the label, and on a
// phone a dot on the button's corner.
export const COUNT_CLASS_NAME =
  "flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs leading-4 font-bold text-gi-primary max-md:absolute max-md:-top-1 max-md:-right-1 max-md:h-4.5 max-md:min-w-4.5 max-md:border-2 max-md:border-gi-primary max-md:px-0 max-md:text-[11px]";
