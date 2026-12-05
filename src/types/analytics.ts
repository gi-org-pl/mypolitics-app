// The events the app sends to analytics (README, "Analytics"). The names
// follow the legacy app where the meaning is the same, so reports carry on.
export type AnalyticsEventName =
  | "quiz_view"
  | "survey_finish"
  | "results_view"
  | "sign_in_complete";

// What an event may carry. Nothing else reaches the tool: never an answer,
// a result or its identifier, or anything about the person.
export interface AnalyticsEventParams {
  // The slug of a quiz, as in its address.
  quiz?: string;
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
