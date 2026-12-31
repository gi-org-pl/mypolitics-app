import { ADULT_AGE, DEMOGRAPHICS_AGE_RANGES } from "@/constants/survey";
import type {
  Survey,
  SurveyPhase,
  SurveySession,
  SurveySessionConfig,
} from "@/types/survey";

import { getFirstPhase } from "./getFirstPhase";

export const isPhaseInSession = (
  phase: SurveyPhase,
  survey: Survey,
  session: SurveySession,
  config: SurveySessionConfig,
): boolean => {
  // No age picked is no range, and so is not under the line.
  const isMinor =
    (DEMOGRAPHICS_AGE_RANGES.find(
      ({ code }) => code === session.demographics.age,
    )?.oldest ?? ADULT_AGE) < ADULT_AGE;
  const isPhaseIn: Record<SurveyPhase, boolean> = {
    "category-select": getFirstPhase(survey) === "category-select",
    questions: true,
    checkpoints: !session.areCheckpointsOff,
    "probe-offer": session.probe !== undefined,
    probe: session.probe?.isAccepted === true,
    "demographics-check": session.probe?.isAccepted === true,
    demographics: true,
    "email-capture": config.isEmailSendingSetUp && !isMinor,
    "results-calculation": true,
    "short-results": true,
  };

  return isPhaseIn[phase];
};
