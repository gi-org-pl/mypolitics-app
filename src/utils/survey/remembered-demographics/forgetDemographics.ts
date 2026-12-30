import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";

import { getDemographicsStorage } from "./getDemographicsStorage";
import { notifyRememberedDemographics } from "./rememberedDemographicsListeners";

export const forgetDemographics = (): void => {
  getDemographicsStorage().removeItem(REMEMBERED_DEMOGRAPHICS_STORAGE_KEY);
  notifyRememberedDemographics();
};
