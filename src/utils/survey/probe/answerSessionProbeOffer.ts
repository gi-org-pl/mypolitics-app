import type { SurveySessionAction } from "@/types/survey";

// The offer is taken: its questions follow. Or it is declined, and the quiz
// goes on to demographics as it does with no offer.
export const answerSessionProbeOffer: SurveySessionAction<
  [isAccepted: boolean]
> = (_survey, session, isAccepted) =>
  session.phase === "probe-offer" && session.probe
    ? {
        ...session,
        phase: isAccepted ? "probe" : "demographics",
        probe: { ...session.probe, isAccepted },
      }
    : session;
