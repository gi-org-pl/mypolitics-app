import { msg } from "@lingui/core/macro";

import { QUIZ_BAND_TITLE_CLASS_NAME } from "@/constants/quiz-landing-layout";

import type { QuizLandingBandTitleSize } from "./QuizLandingBandTitle.types";

// The heading of a quiz the API sends without a name and that has no logo, so
// the page is never without a heading.
export const QUIZ_NAME_FALLBACK = msg`Quiz myPolitics`;

// The type of the name and the height of the logo: the heading of the
// landing page, and the name of the slim band, which sits under the site's
// header and keeps its weight: 24 px from the tablet up, the height of the
// header's logo, and 18 px on a phone, where a name of two or three words
// still fits on one line beside the start. The logos are wordmarks of two
// lines with a mark; at 32 and 40 px their letters are about as tall as the
// capitals of that name.
export const TITLE_TEXT_CLASS_NAMES: Record<QuizLandingBandTitleSize, string> =
  {
    hero: QUIZ_BAND_TITLE_CLASS_NAME,
    slim: "text-lg leading-6 md:text-2xl md:leading-8",
  };

export const TITLE_LOGO_CLASS_NAMES: Record<QuizLandingBandTitleSize, string> =
  {
    hero: "h-10 md:h-14",
    slim: "block h-8 md:h-10",
  };
