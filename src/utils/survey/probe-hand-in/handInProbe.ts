import { SURVEY_SESSION_CONFIG } from "@/constants/survey";
import {
  CreateResultOutcome,
  type Survey,
  type SurveySession,
} from "@/types/survey";
import { sendHandIn } from "@/utils/survey/result/sendHandIn";
import { fitSession } from "@/utils/survey/session/fitSession";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";

import { buildProbeInput } from "./buildProbeInput";
import { forgetProbeAnswers } from "./forgetProbeAnswers";
import { isProbeWorthSending } from "./isProbeWorthSending";
import { rememberHandedInProbe } from "./rememberHandedInProbe";

// The answers to the survey of a study are sent, and leave this browser
// whatever comes of it. Nothing is reported back: the quiz and its result do
// not depend on it. A survey with nothing worth sending is only deleted.
export const handInProbe = async (
  probe: Survey,
  session: Pick<SurveySession, "demographics" | "areDemographicsGiven">,
): Promise<void> => {
  const probeSession = fitSession(
    probe,
    getSurveySessionStore(probe).getState(),
    SURVEY_SESSION_CONFIG,
  );

  if (
    isProbeWorthSending(probe, probeSession) &&
    (await sendHandIn(buildProbeInput(probe, probeSession, session))) ===
      CreateResultOutcome.Stored
  ) {
    rememberHandedInProbe(probe.id);
  }

  forgetProbeAnswers(probe);
};
