import type { ComponentType } from "react";

import { FOCUS_CLASS_NAME, FOCUS_ON_DARK_CLASS_NAME } from "@/constants/focus";

import type {
  StartButtonConcept,
  StartButtonMotionProps,
  StartButtonShape,
  StartButtonSurface,
} from "./StartButton.types";
import { StartButtonBars } from "./StartButtonBars/StartButtonBars";
import { StartButtonCompass } from "./StartButtonCompass/StartButtonCompass";
import { StartButtonProgress } from "./StartButtonProgress/StartButtonProgress";

// The moving part of each concept.
export const CONCEPT_COMPONENTS: Record<
  StartButtonConcept,
  ComponentType<StartButtonMotionProps>
> = {
  bars: StartButtonBars,
  compass: StartButtonCompass,
  progress: StartButtonProgress,
};

// The button: a group, so that its parts follow its pointed-at, focused and
// pressed states, and a stacking context of its own for the parts that are
// drawn behind its triangle. Forced colours draw its edge.
export const BUTTON_CLASS_NAME =
  "group relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-base leading-none font-bold select-none forced-colors:border forced-colors:border-[color:ButtonText]";

// The round button is the size of the play disc of a quiz tile, 48 px, above
// the 44 px of a touch target. The pill is the start of the home page hero:
// 52 px high, the word and then the triangle.
export const SHAPE_CLASS_NAMES: Record<StartButtonShape, string> = {
  round: "size-12",
  pill: "h-13 gap-3 pl-6",
};

// The end of the pill: room after the triangle, or a thin margin around the
// disc of the compass.
export const PILL_END_CLASS_NAMES: Record<StartButtonConcept, string> = {
  bars: "pr-5.5",
  compass: "pr-2",
  progress: "pr-5.5",
};

// The word of the pill. In the "bars" concept it steps back while the
// button is pointed at or focused, to make room for the bars that grow out
// of the triangle; it only moves, so the pill keeps its width.
export const LABEL_CLASS_NAMES: Record<StartButtonConcept, string> = {
  bars: "relative transition-[translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-x-1 group-focus-visible:-translate-x-1",
  compass: "relative",
  progress: "relative",
};

// White on a dark picture, as the start of the hero; teal on a light page.
// Both change colour when pointed at and when pressed, which is all the
// still version keeps.
export const SURFACE_CLASS_NAMES: Record<StartButtonSurface, string> = {
  dark: `bg-white text-gi-primary hover:bg-gi-ash active:bg-gi-dark-ash ${FOCUS_ON_DARK_CLASS_NAME}`,
  light: `bg-gi-primary text-white hover:bg-gi-primary-hover active:bg-gi-dark-primary ${FOCUS_CLASS_NAME}`,
};

// While it moves, the button sinks a little when pressed. It only scales, so
// nothing around it moves.
export const PRESS_CLASS_NAME =
  "transition-[scale,background-color] duration-150 ease-out active:scale-96";
