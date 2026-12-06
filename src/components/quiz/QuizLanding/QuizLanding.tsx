import { SurveyLoadStatus } from "@/types/survey";

import type { QuizLandingProps } from "./QuizLanding.types";
import { QuizLandingContent } from "./QuizLandingContent/QuizLandingContent";
import { QuizLandingLoadError } from "./QuizLandingLoadError/QuizLandingLoadError";
import { QuizLandingLoading } from "./QuizLandingLoading/QuizLandingLoading";

// The landing page of a quiz: the quiz on its way, the quiz that could not be
// read, or the page itself. Its bands run the full width of the page.
export const QuizLanding = ({
  load,
  slug,
  start,
  onRetry,
}: QuizLandingProps) => (
  <div className="flex w-full flex-col">
    {load.status === SurveyLoadStatus.Loading && <QuizLandingLoading />}
    {load.status === SurveyLoadStatus.Failed && (
      <QuizLandingLoadError onRetry={onRetry} />
    )}
    {load.status === SurveyLoadStatus.Ready && (
      <QuizLandingContent survey={load.survey} slug={slug} start={start} />
    )}
  </div>
);
