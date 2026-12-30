// A pill, of the size of the menus beside it. On a phone the
// row of them scrolls sideways to the edges of the page.
export const PILL_CLASS_NAME =
  "flex h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm leading-5 font-bold transition-colors";

export const CHOSEN_PILL_CLASS_NAME =
  "border-gi-primary bg-gi-primary text-white";

export const IDLE_PILL_CLASS_NAME =
  "border-gi-primary/20 bg-white text-gi-primary hover:bg-gi-ash";

// How much of the row stays in view before the chosen pill, in pixels.
export const PILL_SCROLL_MARGIN = 32;
