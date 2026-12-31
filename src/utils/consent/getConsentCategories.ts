import { POSTHOG_KEY } from "@/constants/analytics";
import { CONSENT_OPTIONAL_CATEGORIES } from "@/constants/consent";
import type { OptionalConsentCategory } from "@/types/consent";

// What this build asks a person about: the tools of every build, and PostHog
// when the build has its project. A build that gets the project asks everyone
// again, because no choice made before names PostHog.
export const getConsentCategories = (
  posthogKey: string | undefined = POSTHOG_KEY,
): readonly OptionalConsentCategory[] =>
  posthogKey
    ? [...CONSENT_OPTIONAL_CATEGORIES, "posthog"]
    : CONSENT_OPTIONAL_CATEGORIES;
