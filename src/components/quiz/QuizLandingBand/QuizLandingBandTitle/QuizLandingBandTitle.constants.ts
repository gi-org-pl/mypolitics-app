import { msg } from "@lingui/core/macro";

import type { QuizLandingBandTitleSize } from "./QuizLandingBandTitle.types";

// The heading of a quiz the API sends without a name and that has no logo, so
// the page is never without a heading.
export const QUIZ_NAME_FALLBACK = msg`Quiz myPolitics`;

// The type of the name and the height of the logo: the heading of the
// landing page, and the smaller name of the slim band, one step under it.
export const TITLE_TEXT_CLASS_NAMES: Record<QuizLandingBandTitleSize, string> =
  {
    hero: "text-4xl leading-11 md:text-[56px] md:leading-16",
    slim: "text-2xl leading-8 md:text-4xl md:leading-11",
  };

export const TITLE_LOGO_CLASS_NAMES: Record<QuizLandingBandTitleSize, string> =
  {
    hero: "h-10 md:h-14",
    slim: "block h-8 md:h-10",
  };
