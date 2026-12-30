import type {
  QuizBackgroundFrame,
  QuizBackgroundProps,
} from "../QuizBackground.types";

export interface QuizBackgroundPictureProps
  extends Pick<QuizBackgroundProps, "slug" | "colors" | "mode" | "intensity"> {
  frame: QuizBackgroundFrame; // the size and the text zone the picture is drawn for
  placement: QuizBackgroundPlacement;
  fade?: QuizBackgroundFade; // absent = the only picture of the place
}

// How a picture stands in its place: "hidden" - out of sight, the place is
// not measured yet; "measured" - at its own size from the top of the place;
// "covering" - drawn for a known size and scaled to cover the place.
export type QuizBackgroundPlacement = "hidden" | "measured" | "covering";

// Which way a picture goes while it is one of two: "in" - it comes, "out" - it
// gives way.
export type QuizBackgroundFade = "in" | "out";
