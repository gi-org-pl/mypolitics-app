import type { StartButtonTone } from "@/components/shared/StartButton/StartButton.types";
import { FOCUS_CLASS_NAME, FOCUS_ON_DARK_CLASS_NAME } from "@/constants/focus";

import type { QuizStartLinkAppearance } from "./QuizStartLink.types";

// The look of the link where it stands: a 56 px pill under the example
// result, the same in white with the primary colour's text on the closing
// band, and a 48 px pill across the sticky bar of a phone. The pill ends
// with the triangle of the start button, which sits a little closer to the
// edge than the word. The white pill stands on the dark band of the quiz,
// where only a white focus outline shows.
export const START_LINK_CLASS_NAMES: Record<QuizStartLinkAppearance, string> = {
  primary: `h-14 pr-5.5 pl-6 text-lg ${FOCUS_CLASS_NAME}`,
  light: `h-14 pr-5.5 pl-6 text-lg ${FOCUS_ON_DARK_CLASS_NAME}`,
  bar: `h-12 w-full text-base ${FOCUS_CLASS_NAME}`,
};

export const START_LINK_TONES: Record<
  QuizStartLinkAppearance,
  StartButtonTone
> = {
  primary: "primary",
  light: "white",
  bar: "primary",
};
