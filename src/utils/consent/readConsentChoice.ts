import { CONSENT_STORAGE_KEY } from "@/constants/consent";
import type { ConsentChoice } from "@/types/consent";
import type { TextStorage } from "@/types/storage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";

import { isChoiceCurrent } from "./isChoiceCurrent";
import { isConsentChoice } from "./isConsentChoice";

// The choice a person made, if it is stored and still holds; otherwise
// nothing, and the banner asks again. Without a storage there is nothing to
// read.
export const readConsentChoice = (
  storage: TextStorage | undefined,
  now: number,
): ConsentChoice | null => {
  if (!storage) return null;

  const stored = toJsonStorage<unknown>(storage).getItem(CONSENT_STORAGE_KEY);

  return isConsentChoice(stored) && isChoiceCurrent(stored, now)
    ? stored
    : null;
};
