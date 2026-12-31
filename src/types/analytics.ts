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

// The part of a quiz that is answered, in percent, when it is reported.
export type QuizProgressPercent = 25 | 50 | 75;

// The last of those parts when the taker left: 0 before the first one, 100 when
// every question was answered and only the result was not waited for.
export type QuizLastPercent = 0 | QuizProgressPercent | 100;

// The events PostHog gets: those of the app, and its own.
export type PosthogEventName =
  | AnalyticsEventName
  | "virtual_page_view" // a page is on screen
  | "quiz_started" // the first question of a quiz is on screen
  | "quiz_progress" // a part of the questions is answered
  | "quiz_abandoned" // a started quiz is left before its result
  | "result_shared"; // a link that shares a result was copied

// What an event for PostHog may carry; `toAllowedEvent` drops the rest.
export interface PosthogEventParams extends AnalyticsEventParams {
  // The address of the page, as analytics may see it (`toAnalyticsLocation`).
  page_location?: string;
  percent?: QuizProgressPercent;
  // The last part answered before the quiz was left.
  last_percent?: QuizLastPercent;
  channel?: "link";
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
