import type { SurveySession } from "@/types/survey";

// Whether the quiz is done with: the result is calculated, and the session is
// kept only so that a reload shows the short results again.
export const isSessionFinished = ({
  phase,
}: Partial<Pick<SurveySession, "phase">>): boolean => phase === "short-results";
