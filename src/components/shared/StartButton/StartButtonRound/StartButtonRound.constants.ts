import type { StartButtonSize, StartButtonTone } from "../StartButton.types";

// A disc with the triangle in its middle. Forced colours drop its fill, so
// they draw its edge in the colour of links: it stands for the link of its
// card.
export const ROUND_CLASS_NAME =
  "flex shrink-0 items-center justify-center rounded-full forced-colors:border forced-colors:border-[color:LinkText]";

// 48 px, the play disc of a tile and a featured card, or 40 px on a phone
// row.
export const SIZE_CLASS_NAMES: Record<StartButtonSize, string> = {
  md: "size-12",
  sm: "size-10",
};

export const TONE_CLASS_NAMES: Record<StartButtonTone, string> = {
  primary: "bg-gi-primary text-white",
  white: "bg-white text-gi-primary",
};

// While it may move, the disc sinks a little when its card is pressed, in
// the 150 ms of an exit (`MOTION_EXIT_DURATION_MS`). The shadow is in the
// same transition, for the ring a card draws around the disc while it is
// pointed at. Still, only the ring changes.
export const PRESS_CLASS_NAME =
  "transition-[box-shadow,scale] duration-150 ease-out group-active/start:scale-96";

export const STILL_CLASS_NAME = "transition-shadow duration-150 ease-out";
