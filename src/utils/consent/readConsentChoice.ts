import { CONSENT_STORAGE_KEY } from "@/constants/consent";
import type { ConsentChoice } from "@/types/consent";
import type { TextStorage } from "@/types/storage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";

import { consentChoiceSchema } from "./consentChoiceSchema";
import { isChoiceCurrent } from "./isChoiceCurrent";

// The choice a person made, if it is stored and still holds; otherwise
// nothing, and the banner asks again. Without a storage there is nothing to
// read.
export const readConsentChoice = (
  storage: TextStorage | undefined,
  now: number,
): ConsentChoice | null => {
  if (!storage) return null;

  const stored = consentChoiceSchema.safeParse(
    toJsonStorage<unknown>(storage).getItem(CONSENT_STORAGE_KEY),
  );

  return stored.success && isChoiceCurrent(stored.data, now)
    ? stored.data
    : null;
};
