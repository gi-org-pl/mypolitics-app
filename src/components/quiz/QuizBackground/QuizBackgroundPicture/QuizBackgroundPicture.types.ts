import type { Ref } from "react";

import type {
  QuizBackgroundFrame,
  QuizBackgroundProps,
} from "../QuizBackground.types";

export interface QuizBackgroundPictureProps
  extends Pick<QuizBackgroundProps, "slug" | "colors" | "mode" | "intensity"> {
  ref?: Ref<HTMLDivElement>;
  frame: QuizBackgroundFrame; // the size and the text zone the picture is drawn for
  placement: QuizBackgroundPlacement;
}

// How a picture stands in its place: "hidden" - out of sight, the place is
// not measured yet; "measured" - at its own size from the top of the place;
// "covering" - drawn for a known size and scaled to cover the place.
export type QuizBackgroundPlacement = "hidden" | "measured" | "covering";
