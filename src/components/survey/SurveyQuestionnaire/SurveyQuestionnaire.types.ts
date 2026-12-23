import type { SurveyLoadState, SurveyLoadStatus } from "@/types/survey";

export interface SurveyQuestionnaireProps {
  load: Exclude<SurveyLoadState, { status: typeof SurveyLoadStatus.NotFound }>; // not found is the page's
  onRetry: () => void;
  onFinish?: () => void; // the result is calculated: the taker has finished the quiz
  onResultOpen: (resultId: string) => void; // the taker asked for the full result: show it
  onNewerVersionOpen?: (surveyId: string) => void; // the quiz was replaced while it was taken: open its newer version
}
