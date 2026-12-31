import type { SurveySessionAction } from "@/types/survey";

// The offered survey cannot be had any more - the study is over, or it could
// not be read again after a reload. The quiz goes on as if it was never
// offered. Once the hand-in has started there is nothing left to go on to.
export const dropSessionProbe: SurveySessionAction = (_survey, session) =>
  session.probe === undefined ||
  session.phase === "results-calculation" ||
  session.phase === "short-results"
    ? session
    : {
        ...session,
        phase:
          session.phase === "probe-offer" ||
          session.phase === "probe" ||
          session.phase === "demographics-check"
            ? "demographics"
            : session.phase,
        probe: undefined,
      };
