import {
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "@/constants/consent";
import type { OptionalConsentCategory } from "@/types/consent";
import { getConsentCategories } from "@/utils/consent/getConsentCategories";

// Keeps in the browser a choice that allows only the given categories, as the
// consent dialog leaves it.
export const saveConsent = (...allowed: OptionalConsentCategory[]): void =>
  localStorage.setItem(
    CONSENT_STORAGE_KEY,
    JSON.stringify({
      version: CONSENT_POLICY_VERSION,
      decidedAt: new Date().toISOString(),
      categories: Object.fromEntries(
        getConsentCategories().map((id) => [id, allowed.includes(id)]),
      ),
    }),
  );
