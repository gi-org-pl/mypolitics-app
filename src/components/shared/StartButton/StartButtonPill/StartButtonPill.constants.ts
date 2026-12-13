import { FOCUS_CLASS_NAME, FOCUS_ON_DARK_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { START_BUTTON_GROUP_CLASS_NAME } from "@/constants/start-button";

import type { StartButtonTone } from "../StartButton.types";

// The pill is the group that starts the movement of its parts: the word,
// then the triangle, 12 px apart, in bold. Its place adds the height, the
// padding and the size of the type.
export const PILL_CLASS_NAME = `${START_BUTTON_GROUP_CLASS_NAME} gap-3 leading-none font-bold`;

// The Athena button that draws each fill: the primary button for the teal
// one, the outlined one in white for the white one.
export const BUTTON_TYPES: Record<StartButtonTone, "primary" | "outlined"> = {
  primary: "primary",
  white: "outlined",
};

// Teal gets a transparent border that forced colours draw, and the teal
// focus outline of a light page. White keeps the outlined button's border,
// in white, turns gi-ash when pointed at, and stands on a dark picture or
// band, where only a white focus outline shows.
export const TONE_CLASS_NAMES: Record<StartButtonTone, string> = {
  primary: `${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`,
  white: `border-white bg-white text-gi-primary hover:bg-gi-ash ${FOCUS_ON_DARK_CLASS_NAME}`,
};

// While it may move, the pill sinks a little when pressed, in the 150 ms of
// an exit (`MOTION_EXIT_DURATION_MS`). It only scales, so nothing around it
// moves. Still, it keeps the colour change of the Athena button alone.
export const PRESS_CLASS_NAME =
  "transition-[color,background-color,border-color,scale] duration-150 ease-out active:scale-96";

// The word steps back while the pill is pointed at or focused, to make room
// for the bars that grow out of the triangle; it only moves, so the pill
// keeps its width.
export const LABEL_MOTION_CLASS_NAME =
  "transition-[translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-fine:group-hover/start:-translate-x-1 group-focus-visible/start:-translate-x-1";

// A pill compact on a phone keeps its word for assistive technology only
// below the tablet breakpoint (md, 768 px), so the triangle stands alone in
// it there.
export const COMPACT_LABEL_CLASS_NAME = "max-md:sr-only";
