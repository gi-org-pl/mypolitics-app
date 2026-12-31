import type { SurveySession } from "@/types/survey";

import { isUnderProbeAge } from "./isUnderProbeAge";

// Whether the answers to the survey of a study may be sent: from people of the
// age it is for. The demographics are required once it was taken, so the age
// is known - and where it is not, nothing is sent on a guess.
export const canHandInProbe = ({
  demographics: { age },
  areDemographicsGiven,
}: Pick<SurveySession, "demographics" | "areDemographicsGiven">): boolean =>
  areDemographicsGiven && Boolean(age) && !isUnderProbeAge(age);
