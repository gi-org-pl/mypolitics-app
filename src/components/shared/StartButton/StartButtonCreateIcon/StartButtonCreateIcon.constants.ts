import type { StartButtonTone } from "../StartButton.types";

// The bars of the myPolitics sign on its own grid: X = 4 high, gaps of half
// a bar, an outer end rounder than an inner one.
export const BAR_PATHS: readonly string[] = [
  "M0 1.4A1.4 1.4 0 0 1 1.4 0h4a.6.6 0 0 1 .6.6v2.8a.6.6 0 0 1-.6.6h-4A1.4 1.4 0 0 1 0 2.6Z",
  "M8 .6a.6.6 0 0 1 .6-.6h10A1.4 1.4 0 0 1 20 1.4v1.2A1.4 1.4 0 0 1 18.6 4h-10a.6.6 0 0 1-.6-.6Z",
  "M0 7.4A1.4 1.4 0 0 1 1.4 6h6a.6.6 0 0 1 .6.6v2.8a.6.6 0 0 1-.6.6h-6A1.4 1.4 0 0 1 0 8.6Z",
  "M0 13.4A1.4 1.4 0 0 1 1.4 12h4a.6.6 0 0 1 .6.6v2.8a.6.6 0 0 1-.6.6h-4A1.4 1.4 0 0 1 0 14.6Z",
];

// The last block of the sign: a plus with arms as thick as a bar, as high as
// the two rows it stands in.
export const PLUS_PATH =
  "M13 7.2A1.2 1.2 0 0 1 14.2 6h1.6A1.2 1.2 0 0 1 17 7.2V9h1.8a1.2 1.2 0 0 1 1.2 1.2v1.6a1.2 1.2 0 0 1-1.2 1.2H17v1.8a1.2 1.2 0 0 1-1.2 1.2h-1.6a1.2 1.2 0 0 1-1.2-1.2V13h-1.8a1.2 1.2 0 0 1-1.2-1.2v-1.6A1.2 1.2 0 0 1 11.2 9H13Z";

// Each bar fills with its colour from the left, 60 ms after the one before
// it, and gives it back when the button is left or pressed. Forced colours
// leave the colours out.
const FILL_CLASS_NAME =
  "origin-left scale-x-0 [transform-box:fill-box] transition-[scale] duration-300 ease-out pointer-fine:group-hover/start:scale-x-100 group-focus-visible/start:scale-x-100 group-active/start:scale-x-0 group-active/start:delay-0 group-active/start:duration-150 pointer-fine:group-active/start:scale-x-0 pointer-fine:group-active/start:delay-0 forced-colors:hidden";

export const FILL_CLASS_NAMES: readonly string[] = [
  FILL_CLASS_NAME,
  `${FILL_CLASS_NAME} pointer-fine:group-hover/start:delay-60 group-focus-visible/start:delay-60`,
  `${FILL_CLASS_NAME} pointer-fine:group-hover/start:delay-120 group-focus-visible/start:delay-120`,
  `${FILL_CLASS_NAME} pointer-fine:group-hover/start:delay-180 group-focus-visible/start:delay-180`,
];

// The colours the start button's own bars have on each fill, as text colours:
// Athena's button fills every shape in it with the colour of its text.
export const FILL_COLOR_CLASS_NAMES: Record<
  StartButtonTone,
  readonly string[]
> = {
  white: ["text-mp-red", "text-mp-grey-blue", "text-mp-purple", "text-mp-red"],
  primary: [
    "text-mp-green",
    "text-mp-orange",
    "text-mp-turquoise",
    "text-mp-green",
  ],
};

// The plus makes a quarter turn with a slight overshoot, so it ends as it
// began.
export const PLUS_CLASS_NAME =
  "origin-center [transform-box:fill-box] transition-[rotate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-fine:group-hover/start:rotate-90 group-focus-visible/start:rotate-90";
