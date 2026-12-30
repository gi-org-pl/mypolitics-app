import type { SurveySessionAction } from "@/types/survey";

import { fillSessionDemographics } from "./fillSessionDemographics";
import { readRememberedDemographics } from "./readRememberedDemographics";

// An action that can end the questions, and then does not stop at the
// demographics when they are remembered. An action that did nothing stays
// nothing: only a step of the person leads past the demographics.
export const withRememberedDemographics =
  <Arguments extends unknown[]>(
    action: SurveySessionAction<Arguments>,
  ): SurveySessionAction<Arguments> =>
  (survey, session, ...actionArguments) => {
    const nextSession = action(survey, session, ...actionArguments);

    return nextSession === session
      ? session
      : fillSessionDemographics(
          survey,
          nextSession,
          readRememberedDemographics(),
        );
  };
