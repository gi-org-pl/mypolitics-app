import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";

import { getDemographicsStorage } from "./getDemographicsStorage";
import { givenDemographics } from "./givenDemographics";
import { parseRememberedDemographics } from "./parseRememberedDemographics";

// Whether the remembered demographics were given before this visit: they may
// be another person's, or out of date.
export const areDemographicsFromEarlier = (): boolean => {
  const text = getDemographicsStorage().getItem(
    REMEMBERED_DEMOGRAPHICS_STORAGE_KEY,
  );

  return (
    text !== givenDemographics.text &&
    parseRememberedDemographics(text) !== undefined
  );
};
