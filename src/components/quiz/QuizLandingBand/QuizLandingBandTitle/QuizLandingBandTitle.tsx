import { useLingui } from "@lingui/react";

import { toTrimmedText } from "@/utils/text/toTrimmedText";

import { QUIZ_NAME_FALLBACK } from "./QuizLandingBandTitle.constants";
import type { QuizLandingBandTitleProps } from "./QuizLandingBandTitle.types";

// The heading of the page: the quiz's name, or its logo in white with the
// name as the heading's accessible name. When the API sends no name, the
// logo is named by the name it stands for and the text by a generic one, so
// the heading is never without a name.
export const QuizLandingBandTitle = ({
  name,
  logo,
}: QuizLandingBandTitleProps) => {
  const { i18n } = useLingui();

  return logo === undefined ? (
    <h1 className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold wrap-break-word text-white md:text-[56px] md:leading-16">
      {toTrimmedText(name) ?? i18n._(QUIZ_NAME_FALLBACK)}
    </h1>
  ) : (
    <h1>
      <img
        src={logo.url}
        alt={toTrimmedText(name) ?? i18n._(logo.name)}
        className="h-10 w-auto max-w-full brightness-0 invert md:h-14"
      />
    </h1>
  );
};
