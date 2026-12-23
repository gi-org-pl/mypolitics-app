import {
  CONSENT_OPTIONAL_CATEGORIES,
  CONSENT_POLICY_VERSION,
} from "../../src/constants/consent";

// The stored answer to the cookie question that refuses everything optional.
export const createDecidedConsent = (): string =>
  JSON.stringify({
    version: CONSENT_POLICY_VERSION,
    decidedAt: new Date().toISOString(),
    categories: Object.fromEntries(
      CONSENT_OPTIONAL_CATEGORIES.map((category) => [category, false]),
    ),
  });
