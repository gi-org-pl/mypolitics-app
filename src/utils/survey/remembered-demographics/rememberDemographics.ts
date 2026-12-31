import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";
import type { DemographicsValues } from "@/types/survey";
import { toResultDemographics } from "@/utils/survey/demographics/toResultDemographics";

import { getDemographicsStorage } from "./getDemographicsStorage";
import { givenDemographics } from "./givenDemographics";
import { notifyRememberedDemographics } from "./rememberedDemographicsListeners";

// Keeps the four values for the quizzes that follow. Values in part are not
// kept, as they are never sent in part.
export const rememberDemographics = (values: DemographicsValues): void => {
  if (!toResultDemographics(values)) return;

  const text = JSON.stringify(values);

  getDemographicsStorage().setItem(REMEMBERED_DEMOGRAPHICS_STORAGE_KEY, text);
  givenDemographics.text = text;
  notifyRememberedDemographics();
};
