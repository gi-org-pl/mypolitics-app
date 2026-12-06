import type { SignInMethod } from "@/types/auth";

// The events the app sends to analytics (README, "Analytics"). The names
// follow the legacy app where the meaning is the same, so reports carry on.
export type AnalyticsEventName =
  | "quiz_view"
  | "survey_finish"
  | "results_view"
  | "sign_in_complete"
  | "sign_up_submitted" // the API accepted a registration form
  | "email_verified" // an address was confirmed with the link of its e-mail
  | "password_reset_completed"; // a new password was set with the link of its e-mail

// What an event may carry. Nothing else reaches the tool: never an answer,
// a result or its identifier, or anything about the person - no address,
// name, token or account identifier.
export interface AnalyticsEventParams {
  // The slug of a quiz, as in its address.
  quiz?: string;
  // The way a finished sign-in went: with a password or with Google.
  method?: SignInMethod;
}

// What the person allowed, as Google Consent Mode needs it: Google
// Analytics 4 (`ga4`) and the advertising signals (`adsbygoogle`).
export interface ConsentSignals {
  analytics: boolean;
  ads: boolean;
}

declare global {
  interface Window {
    // The queue Google Tag Manager reads; it exists only after consent.
    dataLayer?: unknown[];
  }
}
