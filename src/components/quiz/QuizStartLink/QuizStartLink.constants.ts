import type { StartButtonTone } from "@/components/shared/StartButton/StartButton.types";

import type { QuizStartLinkAppearance } from "./QuizStartLink.types";

// The look of the link where it stands: a 56 px pill under the example
// result, the same in white with the primary colour's text on the closing
// band, a 48 px pill across the sticky bar of a phone, and the short start
// of the slim band over a result: the white 56 px pill from the tablet up,
// and on a phone a 48 px disc with the triangle alone. The pill ends with
// the triangle of the start button, which sits a little closer to the edge
// than the word. The white pill stands on the dark band of the quiz, so it
// gets the white focus outline of the start button's white fill.
export const START_LINK_CLASS_NAMES: Record<QuizStartLinkAppearance, string> = {
  primary: "h-14 pr-5.5 pl-6 text-lg",
  light: "h-14 pr-5.5 pl-6 text-lg",
  bar: "h-12 w-full text-base",
  band: "size-12 shrink-0 text-base max-md:px-0 md:h-14 md:w-auto md:pr-5.5 md:pl-6 md:text-lg",
};

export const START_LINK_TONES: Record<
  QuizStartLinkAppearance,
  StartButtonTone
> = {
  primary: "primary",
  light: "white",
  bar: "primary",
  band: "white",
};
