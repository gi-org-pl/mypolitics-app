import type { StartButtonShape } from "../StartButton.types";
import type { CompassDiscTone } from "./StartButtonCompass.types";

// The disc the compass is drawn in: the round button itself, or a disc at
// the end of the pill in the button's colours swapped. What moves is clipped
// to the disc.
export const DISC_CLASS_NAMES: Record<StartButtonShape, string> = {
  round:
    "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden rounded-full",
  pill: "relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full forced-colors:border forced-colors:border-[color:ButtonText]",
};

export const PILL_DISC_TONE_CLASS_NAMES: Record<CompassDiscTone, string> = {
  white: "bg-white text-gi-primary",
  teal: "bg-gi-primary text-white",
};

// The two axes of the compass, which grow out of the middle of the disc
// while the button is pointed at or focused.
export const AXIS_CLASS_NAMES: readonly string[] = [
  "absolute inset-x-1.5 top-1/2 h-px -translate-y-1/2 scale-x-0 bg-current opacity-0 transition-[opacity,scale] duration-300 ease-out group-hover:scale-x-100 group-hover:opacity-30 group-focus-visible:scale-x-100 group-focus-visible:opacity-30 forced-colors:hidden",
  "absolute inset-y-1.5 left-1/2 w-px -translate-x-1/2 scale-y-0 bg-current opacity-0 transition-[opacity,scale] duration-300 ease-out group-hover:scale-y-100 group-hover:opacity-30 group-focus-visible:scale-y-100 group-focus-visible:opacity-30 forced-colors:hidden",
];

// A quarter of the disc, in the turquoise of the quiz family, that sweeps
// half a turn like the needle of a compass and stops on the upper right
// quadrant. Pressed, it gets stronger.
const WEDGE_CLASS_NAME =
  "absolute inset-0 -rotate-180 bg-[conic-gradient(currentColor_0deg_90deg,transparent_90deg)] text-mp-turquoise opacity-0 transition-[rotate,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0 group-focus-visible:rotate-0 group-active:duration-100 forced-colors:hidden";

export const WEDGE_CLASS_NAMES: Record<CompassDiscTone, string> = {
  white: `${WEDGE_CLASS_NAME} group-hover:opacity-30 group-focus-visible:opacity-30 group-active:opacity-50`,
  teal: `${WEDGE_CLASS_NAME} group-hover:opacity-45 group-focus-visible:opacity-45 group-active:opacity-70`,
};

// The taker's dot, which lands in the quadrant once the needle has stopped,
// and grows when the button is pressed: red on the white disc, orange on the
// teal one, the colours of the quiz family that keep 3:1 there.
const DOT_CLASS_NAME =
  "absolute top-[26%] left-[62%] size-1.5 scale-0 rounded-full transition-[scale] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-100 group-hover:delay-250 group-focus-visible:scale-100 group-focus-visible:delay-250 group-active:scale-150 group-active:delay-0 forced-colors:hidden";

export const DOT_CLASS_NAMES: Record<CompassDiscTone, string> = {
  white: `${DOT_CLASS_NAME} bg-mp-red`,
  teal: `${DOT_CLASS_NAME} bg-mp-orange`,
};

// The triangle stays over the compass and nudges forward when pressed.
export const ICON_CLASS_NAME =
  "relative z-10 ml-0.5 transition-[translate] duration-150 ease-out group-active:translate-x-0.5";
