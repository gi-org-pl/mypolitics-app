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

// The row rises out of the edge (and its veils lift) while a mouse or a
// trackpad points at the element that holds it, or while the keyboard focus
// is in it - never under a finger: on a phone a tap or a scroll over a card
// lifted it, which looks odd on a small screen (the owner's decision).
// Tailwind's `hover` already waits for a device that can hover; `pointer-fine`
// also leaves out the phones that claim to hover.
export const ORIENTATION_ROW_LIFT_CLASS_NAME =
  "pointer-fine:group-hover:translate-y-0 group-has-focus-visible:translate-y-0";
export const ORIENTATION_ROW_UNVEIL_CLASS_NAME =
  "pointer-fine:group-hover:opacity-0 group-has-focus-visible:opacity-0";
