import { useMemo } from "react";
import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { getQuizLogo } from "@/components/quiz/QuizLandingBand/utils/getQuizLogo";
import { QUIZ_BACKGROUND_LIGHT_BASE } from "@/constants/quiz-background";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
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
// quiz's colours. The background is the quiz's: seeded by its address (the
// slug of a quiz of myPolitics, the main slug or the identifier of a quiz of
// the community), or by its identifier when it has none, and drawn in its
// colours; a quiz of myPolitics with a logo shows its logo in place of its
// name. A quiz with an address can be taken again from the band; it is a
// quiz of this app, since it has a result here.
//
// While the result is on its way, the band stands empty and the section has
// the plain light base, both at their final size, so nothing jumps when the
// quiz arrives.
export const ResultsScreenFrame = ({
  survey,
  children,
}: ResultsScreenFrameProps) => {
  const orientations = survey?.orientations;
  const colors = useMemo(
    () => (orientations ?? []).map(({ color }) => color),
    [orientations],
  );

  if (survey === undefined) {
    return (
      <>
        <div
          aria-hidden="true"
          data-testid="results-quiz-band-placeholder"
          className={`w-full bg-mp-dark-teal ${RESULTS_BAND_PLACEHOLDER_CLASS_NAME}`}
        />
        <div
          className="w-full"
          style={{ backgroundColor: QUIZ_BACKGROUND_LIGHT_BASE }}
        >
          <div className={RESULTS_COLUMN_CLASS_NAME}>{children}</div>
        </div>
      </>
    );
  }

  const address = getQuizAddress(survey);
  const seed = address ?? survey.id;
  const logo =
    survey.isOfficial && address !== undefined
      ? getQuizLogo(address)
      : undefined;

  return (
    <>
      <ResultsQuizBand
        seed={seed}
        colors={colors}
        name={survey.name}
        logo={logo}
        start={
          address === undefined ? undefined : { type: "survey", slug: address }
        }
      />
      <div className="relative w-full overflow-hidden">
        <QuizBackground
          slug={seed}
          colors={colors}
          mode="light"
          intensity={RESULTS_GLOW_INTENSITY}
        />
        <div className={RESULTS_COLUMN_CLASS_NAME}>{children}</div>
      </div>
    </>
  );
};
