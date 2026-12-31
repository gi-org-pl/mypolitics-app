import type { MessageDescriptor } from "@lingui/core";

import type { QuizLastPercent, QuizProgressPercent } from "@/types/analytics";
import type { Survey, SurveyProgress } from "@/types/survey";

export interface SurveyQuestionnaireSessionProps {
  survey: Survey;
  onFinish?: () => void; // the result is calculated: the taker has finished the quiz
  onStart?: () => void; // the first question is on screen, none answered yet
  onProgress?: (percent: QuizProgressPercent) => void; // this part of the questions is answered now, told once in a session
  onAbandon?: (lastPercent: QuizLastPercent) => void; // a started quiz is left before its result, told once in a session
  onResultOpen: (resultId: string) => void; // the taker asked for the full result: show it
  onFundingChange?: (tags: string[] | undefined) => void; // the funding tags of the quiz being answered now
  onNewerVersionOpen?: (surveyId: string) => void; // the quiz was replaced while it was taken: open its newer version
}

// What stands over the content in a phase: the bar and the controls bar.
export interface SurveyFrame {
  progress?: SurveyProgress; // absent: the bar is not drawn
  label?: MessageDescriptor; // the pill, where it shows neither a category nor the quiz name
  categoryName?: string;
  questionsLeft?: number;
  previousLabel?: MessageDescriptor; // the name of the back control, where it is not the default
  canStepBack: boolean;
  canReset: boolean;
}

export type ChangeDirection = "forwards" | "backwards";

export interface ContentChange {
  contentKey: string;
  direction?: ChangeDirection; // absent until the content has changed once
}

export interface ScreenLock {
  isLocked: boolean;
  lock: () => void;
}
