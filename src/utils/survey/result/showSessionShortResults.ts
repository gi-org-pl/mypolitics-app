import type { SurveySessionAction } from "@/types/survey";

// The wait is over and the result can be read: its short card follows. Only
// the results calculation leads there.
export const showSessionShortResults: SurveySessionAction = (
  _survey,
  session,
) =>
  session.phase === "results-calculation"
    ? { ...session, phase: "short-results" }
    : session;
