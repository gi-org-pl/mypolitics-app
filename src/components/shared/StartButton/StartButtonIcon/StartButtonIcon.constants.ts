import type { StartButtonTone } from "../StartButton.types";
import type { StartButtonIconPlacement } from "./StartButtonIcon.types";

// The size of the triangle, and of the box that moves it with its bars.
export const TRIANGLE_SIZE_CLASS_NAMES: Record<
  StartButtonIconPlacement,
  string
> = {
  pill: "h-4 w-3.5",
  disc: "h-4 w-3.5",
  smallDisc: "h-3.5 w-3",
};

// The triangle and the bars behind it move together. Pointed at or focused,
// they move forward to make room for the bars: in a disc by half the width
// of the bars, so the whole stays in the middle; in a pill by a little,
// while its word steps back by as much. Pressed, they move on a little
// further. They grow in the 300 ms of every movement (`MOTION_DURATION_MS`)
// with the slight overshoot of the concept the owner picked (#710), and
// answer a press in the 150 ms of an exit (`MOTION_EXIT_DURATION_MS`).
// The press is written twice: the copy behind `pointer-fine` comes after
// the pointed-at state in the style sheet, so it wins while a mouse holds
// the button down.
const MOVE_CLASS_NAME =
  "relative ml-0.5 block shrink-0 transition-[translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-active/start:duration-150 group-active/start:ease-out pointer-fine:group-active/start:duration-150 pointer-fine:group-active/start:ease-out";

export const MOVE_CLASS_NAMES: Record<StartButtonIconPlacement, string> = {
  pill: `${MOVE_CLASS_NAME} pointer-fine:group-hover/start:translate-x-1 group-focus-visible/start:translate-x-1 group-has-focus-visible/start:translate-x-1 group-active/start:translate-x-2 pointer-fine:group-active/start:translate-x-2`,
  disc: `${MOVE_CLASS_NAME} pointer-fine:group-hover/start:translate-x-1.75 group-focus-visible/start:translate-x-1.75 group-has-focus-visible/start:translate-x-1.75 group-active/start:translate-x-2.75 pointer-fine:group-active/start:translate-x-2.75`,
  smallDisc: `${MOVE_CLASS_NAME} pointer-fine:group-hover/start:translate-x-1.5 group-focus-visible/start:translate-x-1.5 group-has-focus-visible/start:translate-x-1.5 group-active/start:translate-x-2.5 pointer-fine:group-active/start:translate-x-2.5`,
};

// The three bars of the myPolitics sign behind the triangle, in its rhythm:
// bars of X = 4 px with gaps of half a bar, 16 px in all - the height of the
// triangle - and the lengths of the axis pieces of its rows: 1.5X, 3X,
// 1.5X. In the small disc they shrink with the triangle. Forced colours
// leave them out.
const BARS_CLASS_NAME =
  "absolute top-0 right-[calc(100%+2px)] flex h-4 flex-col items-end justify-between forced-colors:hidden";

export const BARS_CLASS_NAMES: Record<StartButtonIconPlacement, string> = {
  pill: BARS_CLASS_NAME,
  disc: BARS_CLASS_NAME,
  smallDisc: `${BARS_CLASS_NAME} origin-top-right scale-[0.875]`,
};

// They grow out of the triangle to the left one after the other, 60 ms
// apart like the rows of the header logo, and slide back into it when the
// button is pressed.
const BAR_CLASS_NAME =
  "block h-1 origin-right scale-x-0 rounded-full transition-[scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-fine:group-hover/start:scale-x-100 group-focus-visible/start:scale-x-100 group-has-focus-visible/start:scale-x-100 group-active/start:scale-x-0 group-active/start:delay-0 group-active/start:duration-150 group-active/start:ease-in pointer-fine:group-active/start:scale-x-0 pointer-fine:group-active/start:delay-0";

export const BAR_CLASS_NAMES: readonly string[] = [
  `${BAR_CLASS_NAME} w-1.5`,
  `${BAR_CLASS_NAME} w-3 pointer-fine:group-hover/start:delay-60 group-focus-visible/start:delay-60 group-has-focus-visible/start:delay-60`,
  `${BAR_CLASS_NAME} w-1.5 pointer-fine:group-hover/start:delay-120 group-focus-visible/start:delay-120 group-has-focus-visible/start:delay-120`,
];

// The colours of the bars, from the top, from the colour logomark: on the
// white button the axis pieces of its rows (red, grey blue, purple), on the
// teal one the position pieces (green, orange, turquoise) - the three that
// keep 3:1 against the button, also in its pointed-at colour (white and
// gi-ash: 3.16 at least; gi-primary and its hover: 4.25 at least).
export const BAR_COLOR_CLASS_NAMES: Record<StartButtonTone, readonly string[]> =
  {
    white: ["bg-mp-red", "bg-mp-grey-blue", "bg-mp-purple"],
    primary: ["bg-mp-green", "bg-mp-orange", "bg-mp-turquoise"],
  };
