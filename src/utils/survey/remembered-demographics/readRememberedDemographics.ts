import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";
import type { DemographicsValues } from "@/types/survey";

import { getDemographicsStorage } from "./getDemographicsStorage";
import { parseRememberedDemographics } from "./parseRememberedDemographics";

export const readRememberedDemographics = (): DemographicsValues | undefined =>
  parseRememberedDemographics(
    getDemographicsStorage().getItem(REMEMBERED_DEMOGRAPHICS_STORAGE_KEY),
  );
