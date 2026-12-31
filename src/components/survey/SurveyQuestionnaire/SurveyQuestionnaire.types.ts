import type { QuizLastPercent, QuizProgressPercent } from "@/types/analytics";
import type { SurveyLoadState, SurveyLoadStatus } from "@/types/survey";

export interface SurveyQuestionnaireProps {
  load: Exclude<SurveyLoadState, { status: typeof SurveyLoadStatus.NotFound }>; // not found is the page's
  onRetry: () => void;
  onFinish?: () => void; // the result is calculated: the taker has finished the quiz
  onStart?: () => void; // the first question is on screen, none answered yet
  onProgress?: (percent: QuizProgressPercent) => void; // this part of the questions is answered now, told once in a session
  onAbandon?: (lastPercent: QuizLastPercent) => void; // a started quiz is left before its result, told once in a session
  onResultOpen: (resultId: string) => void; // the taker asked for the full result: show it
  onFundingChange?: (tags: string[] | undefined) => void; // the funding tags of the quiz being answered now: none while the invitation to a study draws its own marking
  onNewerVersionOpen?: (surveyId: string) => void; // the quiz was replaced while it was taken: open its newer version
}
