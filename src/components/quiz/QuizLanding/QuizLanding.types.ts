import type { QuizStart } from "@/types/quiz-landing";
import type { SurveyLoadState, SurveyLoadStatus } from "@/types/survey";

export interface QuizLandingProps {
  load: Exclude<SurveyLoadState, { status: typeof SurveyLoadStatus.NotFound }>; // not found is decided by the page
  slug: string; // the slug of the address, as typed
  start?: QuizStart; // where the page's start leads; absent: the quiz cannot be started from here
  onRetry: () => void;
}
