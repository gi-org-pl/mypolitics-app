import type { StartButtonTone } from "@/components/shared/StartButton/StartButton.types";

import type { QuizStartLinkAppearance } from "./QuizStartLink.types";

// The look of the link where it stands: a 56 px pill under the example
// result, the same in white with the primary colour's text on the closing
// band, and a 48 px pill across the sticky bar of a phone. The pill ends
// with the triangle of the start button, which sits a little closer to the
// edge than the word. The white pill stands on the dark band of the quiz,
// so it gets the white focus outline of the start button's white fill.
export const START_LINK_CLASS_NAMES: Record<QuizStartLinkAppearance, string> = {
  primary: "h-14 pr-5.5 pl-6 text-lg",
  light: "h-14 pr-5.5 pl-6 text-lg",
  bar: "h-12 w-full text-base",
};

export const START_LINK_TONES: Record<
  QuizStartLinkAppearance,
  StartButtonTone
> = {
  primary: "primary",
  light: "white",
  bar: "primary",
};
