import { useLingui } from "@lingui/react";

import { QUIZ_BAND_NAME_CLASS_NAME } from "@/constants/quiz-landing-layout";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import {
  QUIZ_NAME_FALLBACK,
  TITLE_LOGO_CLASS_NAMES,
  TITLE_TEXT_CLASS_NAMES,
} from "./QuizLandingBandTitle.constants";
import type { QuizLandingBandTitleProps } from "./QuizLandingBandTitle.types";

// The quiz's name, or its logo in white with the name as its accessible
// name. When the API sends no name, the logo is named by the name it stands
// for and the text by a generic one, so the title is never without a name.
// On the landing page it is the page's heading; in the slim band over
// another page about the quiz it is a smaller line of text, since that page
// has a heading of its own.
export const QuizLandingBandTitle = ({
  name,
  logo,
  size = "hero",
}: QuizLandingBandTitleProps) => {
  const { i18n } = useLingui();
  const Element = size === "hero" ? "h1" : "p";

  return logo === undefined ? (
    <Element
      className={`${QUIZ_BAND_NAME_CLASS_NAME} ${TITLE_TEXT_CLASS_NAMES[size]}`}
    >
      {toTrimmedText(name) ?? i18n._(QUIZ_NAME_FALLBACK)}
    </Element>
  ) : (
    <Element>
      <img
        src={logo.url}
        alt={toTrimmedText(name) ?? i18n._(logo.name)}
        className={`w-auto max-w-full brightness-0 invert ${TITLE_LOGO_CLASS_NAMES[size]}`}
      />
    </Element>
  );
};
