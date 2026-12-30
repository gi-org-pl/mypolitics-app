import { RESEARCH_PROBE_HANDED_IN_STORAGE_KEY } from "@/constants/research-probe";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

// Whether this browser has handed the survey of a study in. With no storage
// it is not known, and the survey is offered.
export const isProbeHandedIn = (surveyId: string): boolean =>
  getSafeLocalStorage()?.getItem(RESEARCH_PROBE_HANDED_IN_STORAGE_KEY) ===
  surveyId;
