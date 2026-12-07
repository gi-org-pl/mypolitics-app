import type {
  StartButtonShape,
  StartButtonSurface,
} from "../StartButton.types";

// The triangle and the bars behind it move together. Pointed at or focused,
// they move forward to make room for the bars: in the round button by half
// the width of the bars, so the whole stays in the middle; in the pill by a
// little, while its word steps back by as much (see `LABEL_CLASS_NAMES` of
// the button). Pressed, they move on a little further.
export const GROUP_CLASS_NAMES: Record<StartButtonShape, string> = {
  round:
    "relative ml-0.5 block h-4 w-3.5 shrink-0 transition-[translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1.75 group-focus-visible:translate-x-1.75 group-active:translate-x-2.75 group-active:duration-100 group-active:ease-out",
  pill: "relative ml-0.5 block h-4 w-3.5 shrink-0 transition-[translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1 group-active:translate-x-2 group-active:duration-100 group-active:ease-out",
};

// The three bars of the myPolitics sign behind the triangle, in its rhythm:
// bars of X = 4 px with gaps of half a bar, 16 px in all - the height of the
// triangle - and the lengths of the axis pieces of its rows: 1.5X, 3X,
// 1.5X. They grow out of the triangle to the left, one after the other
// like the rows of the header logo, and slide back into it when the button
// is pressed - the sign turns into the start.
export const BARS_CLASS_NAME =
  "absolute top-0 right-[calc(100%+2px)] flex h-4 flex-col items-end justify-between forced-colors:hidden";

const BAR_CLASS_NAME =
  "block h-1 origin-right scale-x-0 rounded-full transition-[scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 group-active:scale-x-0 group-active:delay-0 group-active:duration-100 group-active:ease-in";

export const BAR_CLASS_NAMES: readonly string[] = [
  `${BAR_CLASS_NAME} w-1.5`,
  `${BAR_CLASS_NAME} w-3 group-hover:delay-60 group-focus-visible:delay-60`,
  `${BAR_CLASS_NAME} w-1.5 group-hover:delay-120 group-focus-visible:delay-120`,
];

// The colours of the bars, from the top, from the colour logomark. On the
// white button they are the axis pieces of its rows (red, grey blue,
// purple), on the teal one the position pieces (green, orange, turquoise):
// in each case the three that keep 3:1 against the button (see the brand
// book, usage.md#contrast; the teal values are measured against #004554).
export const BAR_COLOR_CLASS_NAMES: Record<
  StartButtonSurface,
  readonly string[]
> = {
  dark: ["bg-mp-red", "bg-mp-grey-blue", "bg-mp-purple"],
  light: ["bg-mp-green", "bg-mp-orange", "bg-mp-turquoise"],
};
