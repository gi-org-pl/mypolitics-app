import {
  CONSENT_OPTIONAL_CATEGORIES,
  CONSENT_POLICY_VERSION,
} from "../../src/constants/consent";
import type { OptionalConsentCategory } from "../../src/types/consent";

// The stored answer to the cookie question that refuses everything optional.
// The app accepts only an answer to exactly what its build asks about, so a
// build with a PostHog project needs `posthog` among the categories.
export const createDecidedConsent = (
  categories: readonly OptionalConsentCategory[] = CONSENT_OPTIONAL_CATEGORIES,
): string =>
  JSON.stringify({
    version: CONSENT_POLICY_VERSION,
    decidedAt: new Date().toISOString(),
    categories: Object.fromEntries(
      categories.map((category) => [category, false]),
    ),
  });
