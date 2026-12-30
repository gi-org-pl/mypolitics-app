import type { DemographicsValues } from "@/types/survey";
import { safely } from "@/utils/function/safely";
import { getValidDemographics } from "@/utils/survey/demographics/getValidDemographics";
import { toResultDemographics } from "@/utils/survey/demographics/toResultDemographics";

// The stored text as the four values, or nothing. A text with a field missing,
// or with a value that is no longer on its list, counts as nothing: the person
// is asked again.
export const parseRememberedDemographics = (
  text: string | null,
): DemographicsValues | undefined => {
  const values = getValidDemographics(
    Object(safely<unknown>(() => JSON.parse(text ?? "null"), null)),
  );

  return toResultDemographics(values) ? values : undefined;
};
