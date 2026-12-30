import { RESEARCH_PROBE_QUESTIONS_LEFT } from "@/constants/research-probe";
import type { Survey, SurveySession } from "@/types/survey";

// Whether it is time to ask for the survey of a study: the quiz is on its last
// questions, or its session has been offered one already - after a reload, and
// on the way to the hand-in.
export const isProbeDue = (survey: Survey, session: SurveySession): boolean =>
  session.probe !== undefined ||
  ((session.phase === "questions" || session.phase === "checkpoints") &&
    survey.questions.length - session.entries.length <=
      RESEARCH_PROBE_QUESTIONS_LEFT);
