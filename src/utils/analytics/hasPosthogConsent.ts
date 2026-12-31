import { readConsentChoice } from "@/utils/consent/readConsentChoice";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

// Whether the choice kept in the browser allows PostHog now. It is read where
// it is stored, so a consent withdrawn in another tab counts at once; without
// a storage nothing is allowed.
export const hasPosthogConsent = (): boolean =>
  readConsentChoice(getSafeLocalStorage(), Date.now())?.categories.posthog ===
  true;
