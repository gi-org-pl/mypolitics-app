import type { CONSENT_OPTIONAL_CATEGORIES } from "../constants/consent";

// A tool a person can allow or refuse, by the key it is stored under.
export type OptionalConsentCategory =
  (typeof CONSENT_OPTIONAL_CATEGORIES)[number] | "posthog";

// Every kind, the app's own necessary cookies included, always allowed.
export type ConsentCategory = "necessary" | OptionalConsentCategory;

// PostHog is there only in a build that asks about it (`getConsentCategories`).
export type ConsentCategories = Record<
  Exclude<OptionalConsentCategory, "posthog">,
  boolean
> & { posthog?: boolean };

// What a person chose, under which version of the privacy policy and when.
export interface ConsentChoice {
  version: string;
  // An ISO date and time.
  decidedAt: string;
  categories: ConsentCategories;
}

// Unknown until the stored choice is read, after the page has rendered;
// undecided when there is no choice, or it is too old or made under another
// version of the policy.
export type ConsentState =
  | { status: "unknown" }
  | { status: "undecided" }
  | { status: "decided"; choice: ConsentChoice };

// The consent of the app: the one way scripts are gated.
export interface ConsentValue {
  state: ConsentState;
  // Whether a category is allowed now. Re-rendering with a new value is how
  // a component learns that the answer changed.
  hasConsent: (category: ConsentCategory) => boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  save: (categories: ConsentCategories) => void;
  isSettingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
}
