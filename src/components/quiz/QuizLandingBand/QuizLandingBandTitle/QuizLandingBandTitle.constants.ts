import { msg } from "@lingui/core/macro";

import type { QuizLandingBandTitleSize } from "./QuizLandingBandTitle.types";

// The heading of a quiz the API sends without a name and that has no logo, so
// the page is never without a heading.
export const QUIZ_NAME_FALLBACK = msg`Quiz myPolitics`;

// The type of the name and the height of the logo: the heading of the
// landing page, and the name of the slim band, which sits under the site's
// header and keeps its weight: 20 px on a phone and 24 px from the tablet up,
// the height of the header's logo, so the name does not outweigh the header
// or the band's start. The logos are wordmarks of two lines with a mark, so
// at 32 and 40 px their letters stand as tall as the capitals of that name.
export const TITLE_TEXT_CLASS_NAMES: Record<QuizLandingBandTitleSize, string> =
  {
    hero: "text-4xl leading-11 md:text-[56px] md:leading-16",
    slim: "text-xl leading-7 md:text-2xl md:leading-8",
  };

export const TITLE_LOGO_CLASS_NAMES: Record<QuizLandingBandTitleSize, string> =
  {
    hero: "h-10 md:h-14",
    slim: "block h-8 md:h-10",
  };
