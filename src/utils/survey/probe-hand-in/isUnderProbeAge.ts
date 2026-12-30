import { RESEARCH_PROBE_MIN_AGE } from "@/constants/research-probe";
import { DEMOGRAPHICS_AGE_RANGES } from "@/constants/survey";
import { getAgeCode } from "@/utils/survey/demographics/getAgeCode";

// Whether everybody in the picked age range is under the line of a study. No
// age picked is not under the line.
export const isUnderProbeAge = (age: string | undefined): boolean => {
  const code = getAgeCode(age);

  return DEMOGRAPHICS_AGE_RANGES.some(
    (range) => range.code === code && range.oldest < RESEARCH_PROBE_MIN_AGE,
  );
};
