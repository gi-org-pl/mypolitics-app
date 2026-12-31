import type { SurveySessionAction } from "@/types/survey";

// The question about the remembered demographics is answered: the form is
// next, and it opens empty. Confirmed values are filled in from there.
export const openSessionDemographics: SurveySessionAction = (
  _survey,
  session,
) =>
  session.phase === "demographics-check"
    ? {
        ...session,
        phase: "demographics",
        demographics: {},
        areDemographicsGiven: false,
      }
    : session;
