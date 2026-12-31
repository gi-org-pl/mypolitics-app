import type { PosthogEventName } from "@/types/analytics";

// PostHog Cloud in the European Union: what it stores stays there.
export const POSTHOG_HOST = "https://eu.i.posthog.com";

// The events that may leave the browser.
export const POSTHOG_EVENTS: ReadonlySet<string> = new Set<PosthogEventName>([
  "virtual_page_view",
  "quiz_view",
  "quiz_started",
  "quiz_progress",
  "quiz_abandoned",
  "survey_finish",
  "results_view",
  "result_shared",
  "sign_in_complete",
  "sign_up_submitted",
  "email_verified",
  "password_reset_completed",
]);

// What the library adds to an event and may stay: the key of the project, the
// library itself, and the kind of the browser and the device. Its random
// identifiers are checked apart (`POSTHOG_ID_PATTERN`). It would also add the
// address of the page, its title and its referrer: they are not here.
export const POSTHOG_LIBRARY_PROPERTIES = [
  "token",
  "$process_person_profile",
  "$lib",
  "$lib_version",
  "$browser",
  "$browser_version",
  "$os",
  "$os_version",
  "$device_type",
] as const;

// The random identifiers the library makes: of the browser and of the visit.
// Anything else in their place - an e-mail address, an account - is refused.
export const POSTHOG_ID_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

// The slug of a quiz, or its identifier while it has no slug.
export const POSTHOG_QUIZ_PATTERN = /^[\w-]{1,100}$/;

// What the library keeps in the browser: its record, the visit, and whether
// it may run.
export const POSTHOG_STORAGE_PATTERN = /^(ph_|__ph_)/;
