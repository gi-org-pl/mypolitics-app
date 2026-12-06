import type { Survey, SurveySessionStore } from "@/types/survey";

export interface PreviewQuestionsProps {
  survey: Survey; // the quiz of the run
  store: SurveySessionStore; // the session of the run, to mark the question on screen
  onShowResult: () => void; // "Pokaż wyniki": the result of the answers so far
}
