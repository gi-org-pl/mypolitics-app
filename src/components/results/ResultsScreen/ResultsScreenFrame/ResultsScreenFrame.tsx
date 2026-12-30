import { useMemo } from "react";
import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizFunding } from "@/components/quiz/QuizFunding/QuizFunding";
import { getQuizLogo } from "@/components/quiz/QuizLandingBand/utils/getQuizLogo";
import { QUIZ_BACKGROUND_LIGHT_BASE } from "@/constants/quiz-background";
import { getSurveyBackground } from "@/utils/quiz-background/getSurveyBackground";
import { readQuizLogoUrl } from "@/utils/quiz-logo/readQuizLogoUrl";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { getCardFileName } from "@/utils/short-results/getCardFileName";
import { ResultsQuizBand } from "./ResultsQuizBand/ResultsQuizBand";
import { RESULTS_BAND_PLACEHOLDER_CLASS_NAME } from "./ResultsQuizBand/ResultsQuizBand.constants";
import {
  RESULTS_COLUMN_CLASS_NAME,
  RESULTS_GLOW_INTENSITY,
} from "./ResultsScreenFrame.constants";
import type { ResultsScreenFrameProps } from "./ResultsScreenFrame.types";

// The page around a result, in the look of its quiz's landing page: the
// slim band of the quiz under the site's header, and under it the sheet of
// the result on the light background of the quiz - the same picture the
// example results of the landing page stand on, much fainter, a glow of the
// quiz's colours. A quiz of myPolitics with a logo shows its logo in place of
// its name. The quiz can be taken again from the band. As on the landing page,
// the marking of the programme that paid for the quiz is the last thing before
// the footer.
//
// While the result is on its way, the band stands empty and the section has
// the plain light base, both at their final size, so nothing jumps when the
// quiz arrives.
//
// The section takes the height a result shorter than the screen leaves over,
// so its background always ends at the footer (`data-fills-main`, root.tsx).
export const ResultsScreenFrame = ({
  survey,
  shortResults,
  children,
}: ResultsScreenFrameProps) => {
  const background = useMemo(
    () => survey && getSurveyBackground(survey),
    [survey],
  );

  if (survey === undefined || background === undefined) {
    return (
      <>
        <div
          aria-hidden="true"
          data-testid="results-quiz-band-placeholder"
          className={`w-full bg-mp-dark-teal ${RESULTS_BAND_PLACEHOLDER_CLASS_NAME}`}
        />
        <div
          data-fills-main
          className="w-full shrink-0 grow"
          style={{ backgroundColor: QUIZ_BACKGROUND_LIGHT_BASE }}
        >
          <div className={RESULTS_COLUMN_CLASS_NAME}>{children}</div>
        </div>
      </>
    );
  }

  const address = getQuizAddress(survey);
  const logo = getQuizLogo(address, readQuizLogoUrl(survey.logoUrl));

  return (
    <>
      <ResultsQuizBand
        background={background}
        name={survey.name}
        logo={logo}
        start={{ slug: address, projectId: survey.projectId }}
        shortResults={shortResults}
        fileName={getCardFileName(survey)}
        tags={survey.tags}
      />
      <div
        data-fills-main
        className="relative w-full shrink-0 grow overflow-hidden"
      >
        <QuizBackground
          {...background}
          mode="light"
          intensity={RESULTS_GLOW_INTENSITY}
        />
        <div className={RESULTS_COLUMN_CLASS_NAME}>{children}</div>
      </div>
      <QuizFunding tags={survey.tags} />
    </>
  );
};
