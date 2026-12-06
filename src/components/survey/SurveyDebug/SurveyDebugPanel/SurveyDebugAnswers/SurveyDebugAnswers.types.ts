import type {
  ResultInput,
  Survey,
  SurveyAnswerEntry,
  SurveySession,
} from "@/types/survey";

export interface SurveyDebugAnswersProps {
  survey: Survey;
  session: SurveySession;
  input: ResultInput; // the hand-in the session would send now
  onLoad: (entries: readonly SurveyAnswerEntry[]) => void;
}
