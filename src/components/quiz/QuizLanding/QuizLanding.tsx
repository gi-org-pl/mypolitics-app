import { useLingui } from "@lingui/react";

import { SkeletonSwap } from "@/components/shared/SkeletonSwap/SkeletonSwap";
import { SurveyLoadStatus } from "@/types/survey";
import { useQuizTransitionStyle } from "@/utils/page-transition/useQuizTransitionStyle";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { useKnownQuiz } from "@/utils/quiz-list/useKnownQuiz";
import { useDropStaleSurveyProgress } from "@/utils/survey/session/useDropStaleSurveyProgress";

import { QuizLandingBand } from "../QuizLandingBand/QuizLandingBand";
import { getQuizLogo } from "../QuizLandingBand/utils/getQuizLogo";

import type { QuizLandingProps } from "./QuizLanding.types";
import { QuizLandingContent } from "./QuizLandingContent/QuizLandingContent";
import { QuizLandingContentSkeleton } from "./QuizLandingContentSkeleton/QuizLandingContentSkeleton";
import { QuizLandingLoadError } from "./QuizLandingLoadError/QuizLandingLoadError";
import { QuizLandingLoading } from "./QuizLandingLoading/QuizLandingLoading";

// The landing page of a quiz: the quiz on its way, the quiz that could not be
// read, or the page itself. Its bands run the full width of the page.
//
// The top of the page - the skeleton of the band while the quiz is on its
// way, then the band - stands in one frame that stays while the quiz is read. A
// quiz's card grows into that frame on the way here (`useQuizTransitionStyle`),
// and the browser follows the frame live while it grows: had the band taken
// the place of its skeleton in a new element, the quiz read during the
// transition would cut it short.
//
// Once the quiz is read, the progress stored for it is checked against it, so
// a start button never offers to continue a quiz that has changed.
export const QuizLanding = ({
  load,
  slug,
  start,
  onRetry,
}: QuizLandingProps) => {
  const { i18n } = useLingui();
  const transitionStyle = useQuizTransitionStyle(slug, "landing");
  const isLoading = load.status === SurveyLoadStatus.Loading;
  const known = useKnownQuiz(slug);
  const isNamedByText =
    known !== undefined && !getQuizLogo(slug, known?.logoUrl);

  useDropStaleSurveyProgress(
    load.status === SurveyLoadStatus.Ready ? load.survey : undefined,
  );

  return (
    <div className="flex w-full flex-col">
      <div className="w-full" style={transitionStyle}>
        <SkeletonSwap
          isLoading={isLoading}
          skeleton={
            <QuizLandingLoading
              name={isNamedByText ? readQuizText(known.name, i18n) : undefined}
              colors={known?.colors}
            />
          }
        >
          {load.status === SurveyLoadStatus.Failed && (
            <QuizLandingLoadError onRetry={onRetry} />
          )}
          {load.status === SurveyLoadStatus.Ready && (
            <QuizLandingBand survey={load.survey} slug={slug} start={start} />
          )}
        </SkeletonSwap>
      </div>
      <SkeletonSwap
        isLoading={isLoading}
        skeleton={<QuizLandingContentSkeleton />}
      >
        {load.status === SurveyLoadStatus.Ready && (
          <QuizLandingContent survey={load.survey} slug={slug} start={start} />
        )}
      </SkeletonSwap>
    </div>
  );
};
