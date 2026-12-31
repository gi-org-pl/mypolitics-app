import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";

import { rememberedDemographicsListeners } from "./rememberedDemographicsListeners";

// Tells of every change of the remembered demographics: one made on this page
// at once, one made in another tab with a storage event - of their record, or
// of the whole storage being cleared.
export const subscribeRememberedDemographics = (onChange: () => void) => {
  const onStorage = ({ key }: StorageEvent) => {
    if (key === null || key === REMEMBERED_DEMOGRAPHICS_STORAGE_KEY) onChange();
  };

  rememberedDemographicsListeners.add(onChange);
  window.addEventListener("storage", onStorage);

  return () => {
    rememberedDemographicsListeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
};
