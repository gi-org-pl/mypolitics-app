import type { OrientationRowSize } from "@/types/orientation-row";

// A row of orientations (a quiz card, the hero of the home page) moves one
// place to the left after a wait drawn anew between these two, so the rows of
// a page never move together (the owner's decision, #616).
export const ORIENTATION_ROW_SHIFT_MIN_MS = 4000;
export const ORIENTATION_ROW_SHIFT_MAX_MS = 9000;

// One place takes this long.
export const ORIENTATION_ROW_SHIFT_MS = 500;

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

// The row along the bottom edge of a card or a band, shared by the row and
// its skeleton: half as tall as an orientation plus the 10 px it lifts by.
export const ORIENTATION_ROW_CLASS_NAME =
  "relative h-[calc(var(--row-size)/2+10px)] w-full shrink-0 overflow-hidden [--row-step:calc(var(--row-size)+var(--row-gap))]";

// The size of an orientation and the gap after it, as the row's variables.
export const ORIENTATION_ROW_SIZE_CLASS_NAMES: Record<
  OrientationRowSize,
  string
> = {
  card: "[--row-gap:8px] [--row-size:36px] md:[--row-gap:10px] md:[--row-size:44px]",
  band: "[--row-gap:8px] [--row-size:40px] md:[--row-gap:12px] md:[--row-size:52px]",
  hero: "[--row-gap:12px] [--row-size:72px] md:[--row-gap:20px] md:[--row-size:88px]",
};
