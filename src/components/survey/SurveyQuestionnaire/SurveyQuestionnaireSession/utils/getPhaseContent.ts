import type { ComponentType } from "react";

import type { SurveyPhase, SurveyPhaseContentProps } from "@/types/survey";

import {
  LOCAL_RUN_UNDRAWN_PHASES,
  SURVEY_PHASE_CONTENT,
} from "../SurveyQuestionnaireSession.constants";

// The content drawn in a phase, or nothing when the phase is not drawn: it
// has no content, or the run is local and the phase is one a local run moves
// past.
export const getPhaseContent = (
  phase: SurveyPhase,
  isLocal: boolean,
): ComponentType<SurveyPhaseContentProps> | undefined =>
  isLocal && LOCAL_RUN_UNDRAWN_PHASES.includes(phase)
    ? undefined
    : SURVEY_PHASE_CONTENT[phase];
