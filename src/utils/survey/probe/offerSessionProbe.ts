import type { Survey, SurveySessionAction } from "@/types/survey";

// The survey of a study is offered between the last question of the quiz and
// the demographics, so before the taker is told that the result is close.
export const offerSessionProbe: SurveySessionAction<
  [probe: Pick<Survey, "id" | "projectId">]
> = (_survey, session, { id, projectId }) =>
  session.phase === "demographics" && session.probe === undefined
    ? {
        ...session,
        phase: "probe-offer",
        probe: { surveyId: id, projectId, isAccepted: false },
      }
    : session;
