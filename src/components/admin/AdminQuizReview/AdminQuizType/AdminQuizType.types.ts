import type { AdminQuizTypeFailure, SurveyType } from "@/types/admin";

export interface AdminQuizTypeProps {
  type?: SurveyType; // none: a type the app does not know
  isLocked: boolean; // the status of the quiz allows no change
  isSaving: boolean;
  failure?: AdminQuizTypeFailure; // why the last save failed
  onChange: (type: SurveyType) => void;
  onSendAgain: () => void; // sends a quiz a save left a draft for review again
}
