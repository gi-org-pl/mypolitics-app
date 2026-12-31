import {
  CONSENT_OPTIONAL_CATEGORIES,
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "@/constants/consent";
import type { OptionalConsentCategory } from "@/types/consent";

// Keeps in the browser a choice that allows only the given categories, as the
// consent dialog leaves it.
export const saveConsent = (...allowed: OptionalConsentCategory[]): void =>
  localStorage.setItem(
    CONSENT_STORAGE_KEY,
    JSON.stringify({
      version: CONSENT_POLICY_VERSION,
      decidedAt: new Date().toISOString(),
      categories: Object.fromEntries(
        CONSENT_OPTIONAL_CATEGORIES.map((id) => [id, allowed.includes(id)]),
      ),
    }),
  );
