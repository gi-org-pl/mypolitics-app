import { useMemo, useSyncExternalStore } from "react";

import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";
import type { DemographicsValues } from "@/types/survey";

import { getDemographicsStorage } from "./getDemographicsStorage";
import { parseRememberedDemographics } from "./parseRememberedDemographics";
import { subscribeRememberedDemographics } from "./subscribeRememberedDemographics";

export const useRememberedDemographics = (): DemographicsValues | undefined => {
  const text = useSyncExternalStore(
    subscribeRememberedDemographics,
    () => getDemographicsStorage().getItem(REMEMBERED_DEMOGRAPHICS_STORAGE_KEY),
    () => null,
  );

  return useMemo(() => parseRememberedDemographics(text), [text]);
};
