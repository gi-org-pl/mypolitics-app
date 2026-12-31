import type { SurveySessionAction } from "@/types/survey";

// Every question of the offered survey is done: the quiz goes on.
export const leaveSessionProbe: SurveySessionAction = (_survey, session) =>
  session.phase === "probe" ? { ...session, phase: "demographics" } : session;
