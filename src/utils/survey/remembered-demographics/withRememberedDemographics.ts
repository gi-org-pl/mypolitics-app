import type { SurveySessionAction } from "@/types/survey";

import { fillRememberedDemographics } from "./fillRememberedDemographics";

// An action that can lead to the demographics, and then does not stop there
// when they are remembered. An action that did nothing stays nothing: only a
// step of the person leads past the demographics.
export const withRememberedDemographics =
  <Arguments extends unknown[]>(
    action: SurveySessionAction<Arguments>,
  ): SurveySessionAction<Arguments> =>
  (survey, session, ...actionArguments) => {
    const nextSession = action(survey, session, ...actionArguments);

    return nextSession === session
      ? session
      : fillRememberedDemographics(survey, nextSession);
  };
