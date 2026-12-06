import type { SurveyLoadState, SurveyLoadStatus } from "@/types/survey";

export interface QuizLandingProps {
  load: Exclude<SurveyLoadState, { status: typeof SurveyLoadStatus.NotFound }>; // not found and not migrated are decided by the page
  slug: string; // the slug of the address, as typed
  onRetry: () => void;
}
