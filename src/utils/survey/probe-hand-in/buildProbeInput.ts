import type { ResultInput, Survey, SurveySession } from "@/types/survey";
import { buildResultInput } from "@/utils/survey/result/buildResultInput";

// The hand-in of the survey of a study: its own session, its own identifier
// and its own answers. Of the quiz it was offered in it carries only the
// demographics, which the taker is asked for once - never the quiz, its result
// or a mark that the two go together.
export const buildProbeInput = (
  probe: Survey,
  probeSession: SurveySession,
  {
    demographics,
    areDemographicsGiven,
  }: Pick<SurveySession, "demographics" | "areDemographicsGiven">,
): ResultInput =>
  buildResultInput(probe, {
    ...probeSession,
    demographics,
    areDemographicsGiven,
  });
