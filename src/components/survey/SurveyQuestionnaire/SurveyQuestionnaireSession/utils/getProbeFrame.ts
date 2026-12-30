import type { SurveyProbe } from "@/types/survey";

import { GO_BACK_LABEL } from "../SurveyQuestionnaireSession.constants";
import type { SurveyFrame } from "../SurveyQuestionnaireSession.types";
import { getSurveyFrame } from "./getSurveyFrame";

// The bar and the controls of the survey of a study: its own, from its first
// question to its last, so that the quiz does not seem to have grown. Back
// always works - the first question leads back to the offer. Starting the quiz
// over is not on offer here: it would read as starting the survey over.
export const getProbeFrame = ({
  survey,
  session: { session },
}: SurveyProbe): SurveyFrame => ({
  ...getSurveyFrame(survey, session),
  canStepBack: true,
  canReset: false,
  previousLabel: session.entries.length === 0 ? GO_BACK_LABEL : undefined,
});
