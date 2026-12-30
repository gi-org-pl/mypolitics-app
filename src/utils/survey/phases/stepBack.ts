import type { SurveySessionAction } from "@/types/survey";

import { canStepBack } from "./canStepBack";

// From e-mail capture the step leads to demographics and removes nothing, and
// neither does the way back through the survey of a study: demographics, and
// the question whether the remembered ones are still right, lead to it when it
// was taken, and demographics to its offer when it was declined. Steps between
// the questions of that survey are the steps of its own session.
//
// Anywhere else the step leads to the last done question, which is open again
// with no trace of what was picked; an offer that was passed is made anew at
// the end. A shown card is never removed.
export const stepBack: SurveySessionAction = (_survey, session) => {
  if (!canStepBack(session)) return session;

  if (session.phase === "email-capture") {
    return { ...session, phase: "demographics" };
  }

  if (session.phase === "probe") {
    return { ...session, phase: "probe-offer" };
  }

  if (session.phase === "demographics-check") {
    return { ...session, phase: "probe" };
  }

  if (session.phase === "demographics" && session.probe) {
    return {
      ...session,
      phase: session.probe.isAccepted ? "probe" : "probe-offer",
    };
  }

  const reopenedId = session.entries.at(-1)?.questionId;

  return {
    ...session,
    phase: "questions",
    probe: undefined,
    entries: session.entries.slice(0, -1),
    checkpointRecord: {
      ...session.checkpointRecord,
      timeSamples: session.checkpointRecord.timeSamples.filter(
        ({ questionId }) => questionId !== reopenedId,
      ),
    },
  };
};
