import { SURVEY_SESSION_CONFIG } from "@/constants/survey";
import {
  SurveyResultState,
  type SurveySession,
  type SurveySessionAction,
  type SurveySessionConfig,
} from "@/types/survey";

import { isPhaseInSession } from "@/utils/survey/phases/isPhaseInSession";
import { areDemographicsRequired } from "./areDemographicsRequired";
import { toResultDemographics } from "./toResultDemographics";

// The see-results button (given) takes all four fields; the skip button
// keeps the picked values for the screen, and does nothing while the
// demographics are required. When e-mail capture is not part of the session,
// an address typed before the taker went back is dropped, so it is never used.
export const leaveSessionDemographics: SurveySessionAction<
  [isGiven: boolean, config?: SurveySessionConfig]
> = (survey, session, isGiven, config = SURVEY_SESSION_CONFIG) => {
  const isComplete = toResultDemographics(session.demographics) !== undefined;

  const canLeave = isGiven ? isComplete : !areDemographicsRequired(session);

  if (session.phase !== "demographics" || !canLeave) {
    return session;
  }

  const leftSession: SurveySession = {
    ...session,
    areDemographicsGiven: isGiven,
  };

  return isPhaseInSession("email-capture", survey, leftSession, config)
    ? { ...leftSession, phase: "email-capture" }
    : {
        ...leftSession,
        phase: "results-calculation",
        email: null,
        resultState: SurveyResultState.NotSent,
      };
};
