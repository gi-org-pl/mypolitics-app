import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";

import type { QuizStartLinkAppearance } from "./QuizStartLink.types";

// The look of the link where it stands: a 56 px pill under the example
// result, the same in white with the primary colour's text on the closing
// band, and a 48 px pill across the sticky bar of a phone.
export const START_LINK_CLASS_NAMES: Record<QuizStartLinkAppearance, string> = {
  primary: `h-14 px-6 text-lg leading-none font-bold ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`,
  light: `h-14 border border-white bg-white px-6 text-lg leading-none font-bold text-gi-primary hover:bg-gi-ash ${FOCUS_CLASS_NAME}`,
  bar: `h-12 w-full text-base leading-none font-bold ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`,
};
