import { RESEARCH_PROBE_HANDED_IN_STORAGE_KEY } from "@/constants/research-probe";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

export const rememberHandedInProbe = (surveyId: string): void =>
  getSafeLocalStorage()?.setItem(
    RESEARCH_PROBE_HANDED_IN_STORAGE_KEY,
    surveyId,
  );
