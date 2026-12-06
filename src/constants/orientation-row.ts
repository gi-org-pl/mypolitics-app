// A row of orientations (a quiz card, the hero of the home page) moves one
// place to the left after a wait drawn anew between these two, so the rows of
// a page never move together (the owner's decision, #616).
export const ORIENTATION_ROW_SHIFT_MIN_MS = 4000;
export const ORIENTATION_ROW_SHIFT_MAX_MS = 9000;

// One place takes this long; the orientations stay in full colour this long
// after it before they dim again.
export const ORIENTATION_ROW_SHIFT_MS = 500;
export const ORIENTATION_ROW_GLOW_MS = 300;

// The movement of one place, eased in and out.
export const ORIENTATION_ROW_SHIFT_CLASS_NAME =
  "transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]";
