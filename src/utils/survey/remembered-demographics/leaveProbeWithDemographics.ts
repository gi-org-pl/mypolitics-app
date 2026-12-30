import type { SurveySessionAction } from "@/types/survey";
import { leaveSessionProbe } from "@/utils/survey/probe/leaveSessionProbe";

import { areDemographicsFromEarlier } from "./areDemographicsFromEarlier";
import { withRememberedDemographics } from "./withRememberedDemographics";

const leaveProbe = withRememberedDemographics(leaveSessionProbe);

// The survey of a study is done. It must not be sent with somebody else's
// demographics, so those remembered from an earlier visit are shown first.
// Those given on this visit are used as they are.
export const leaveProbeWithDemographics: SurveySessionAction = (
  survey,
  session,
) =>
  session.phase === "probe" && areDemographicsFromEarlier()
    ? { ...session, phase: "demographics-check" }
    : leaveProbe(survey, session);
