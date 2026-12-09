import { SurveyLoadStatus } from "@/types/survey";
import { useQuizTransitionStyle } from "@/utils/page-transition/useQuizTransitionStyle";

import { QuizLandingBand } from "../QuizLandingBand/QuizLandingBand";

import type { QuizLandingProps } from "./QuizLanding.types";
import { QuizLandingContent } from "./QuizLandingContent/QuizLandingContent";
import { QuizLandingLoadError } from "./QuizLandingLoadError/QuizLandingLoadError";
import { QuizLandingLoading } from "./QuizLandingLoading/QuizLandingLoading";

// The landing page of a quiz: the quiz on its way, the quiz that could not be
// read, or the page itself. Its bands run the full width of the page.
//
// The top of the page - the empty band of the quiz on its way, then the band
// of the quiz - stands in one frame that stays while the quiz is read. A
// quiz's card grows into that frame on the way here (`useQuizTransitionStyle`),
// and the browser follows the frame live while it grows: had the band taken
// the place of the empty one in a new element, the quiz read during the
// transition would cut it short.
export const QuizLanding = ({
  load,
  slug,
  start,
  onRetry,
}: QuizLandingProps) => {
  const transitionStyle = useQuizTransitionStyle(slug, "landing");

  return (
    <div className="flex w-full flex-col">
      <div className="w-full" style={transitionStyle}>
        {load.status === SurveyLoadStatus.Loading && <QuizLandingLoading />}
        {load.status === SurveyLoadStatus.Failed && (
          <QuizLandingLoadError onRetry={onRetry} />
        )}
        {load.status === SurveyLoadStatus.Ready && (
          <QuizLandingBand survey={load.survey} slug={slug} start={start} />
        )}
      </div>
      {load.status === SurveyLoadStatus.Ready && (
        <QuizLandingContent survey={load.survey} slug={slug} start={start} />
      )}
    </div>
  );
};
