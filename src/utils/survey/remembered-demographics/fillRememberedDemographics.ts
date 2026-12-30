import type { SurveySessionAction } from "@/types/survey";

import { fillSessionDemographics } from "./fillSessionDemographics";
import { readRememberedDemographics } from "./readRememberedDemographics";

// A session that stands on the demographics goes past them when they are
// remembered in this browser.
export const fillRememberedDemographics: SurveySessionAction = (
  survey,
  session,
) => fillSessionDemographics(survey, session, readRememberedDemographics());
