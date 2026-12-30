import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizLandingBandTitle } from "@/components/quiz/QuizLandingBand/QuizLandingBandTitle/QuizLandingBandTitle";
import { QuizStartLink } from "@/components/quiz/QuizStartLink/QuizStartLink";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import {
  RESULTS_BAND_BACKGROUND_INTENSITY,
  RESULTS_BAND_CLASS_NAME,
} from "./ResultsQuizBand.constants";
import type { ResultsQuizBandProps } from "./ResultsQuizBand.types";
import { ResultsQuizBandDownload } from "./ResultsQuizBandDownload/ResultsQuizBandDownload";
import { useBandDownload } from "./utils/useBandDownload";

// The slim band over a result, under the site's header: the quiz the result
// belongs to, on the dark background of its landing page's band - the same
// picture, colours and base, the picture fainter, so the band does not draw
// the eye from the result - with its logo or its name on the left and the
// short start that takes it again on the right, after the round download of
// the short results. The name is a line of text: the heading of the page is
// the result's.
export const ResultsQuizBand = ({
  background,
  name,
  logo,
  start,
  shortResults,
  fileName = "",
  tags,
}: ResultsQuizBandProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  const { isDownloading, hasDownloadFailed, download } = useBandDownload(
    { results: shortResults, quizName: name, background, tags },
    fileName,
  );

  return (
    <section
      data-testid="results-quiz-band"
      className="relative w-full overflow-hidden bg-mp-dark-teal"
    >
      <QuizBackground
        {...background}
        mode="dark"
        textRef={textRef}
        intensity={RESULTS_BAND_BACKGROUND_INTENSITY}
      />
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} ${RESULTS_BAND_CLASS_NAME} flex flex-col justify-center gap-3`}
      >
        <div className="flex items-center justify-between gap-4">
          <div ref={textRef} className="min-w-0">
            <QuizLandingBandTitle name={name} logo={logo} size="slim" />
          </div>
          {(shortResults || start) && (
            <div className="flex shrink-0 items-center gap-2 md:gap-3">
              {shortResults && (
                <ResultsQuizBandDownload
                  isBusy={isDownloading}
                  onDownload={download}
                />
              )}
              {start && (
                <QuizStartLink
                  start={start}
                  appearance="band"
                  isWatched={false}
                />
              )}
            </div>
          )}
        </div>
        {hasDownloadFailed && (
          <p
            role="alert"
            className="text-right text-sm leading-5 font-bold text-white"
          >
            <Trans>Nie udało się pobrać obrazka. Spróbuj ponownie.</Trans>
          </p>
        )}
      </div>
    </section>
  );
};
