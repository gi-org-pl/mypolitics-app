import type { SurveySession } from "@/types/survey";

// Whether the demographics cannot be skipped: once the survey of a study was
// taken in the quiz, as its answers mean nothing without them.
export const areDemographicsRequired = ({
  probe,
}: Pick<SurveySession, "probe">): boolean => probe?.isAccepted === true;
