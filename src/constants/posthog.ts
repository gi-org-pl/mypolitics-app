import type {
  AnswerWay,
  DraftWay,
  EditorAction,
  FailureReason,
  PosthogEventName,
} from "@/types/analytics";
import type { QuizDraftTab } from "@/types/quiz-draft";
import type { QuizFilters } from "@/types/quiz-filters";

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
  "quiz_setting_changed",
  "quiz_restarted",
  "answer_way_used",
  "study_answered",
  "quiz_list_filtered",
  "file_downloaded",
  "editor_way_chosen",
  "editor_draft_created",
  "editor_tab_opened",
  "editor_draft_saved",
  "editor_quiz_sent",
  "editor_quiz_withdrawn",
  "editor_failed",
  "quiz_published",
  "sign_in_failed",
  "sign_up_failed",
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

// The files a person can download: the materials by their identifiers
// (`EDU_DOWNLOADS`), then the ones the app makes. The name of a file is never
// sent: that of a quiz holds its title.
export const POSTHOG_FILES: readonly string[] = [
  "guide",
  "infographics",
  "worksheet",
  "poster",
  "scenario-neighbours",
  "worksheet-neighbours",
  "scenario-eu",
  "worksheet-eu",
  "scenario-municipality",
  "worksheet-municipality",
  "result-picture",
  "quiz-draft",
  "ai-skill",
];

// The values of the next properties are records, so the build fails until a
// value added to one of the types is decided on here too.
export const POSTHOG_WAYS: Record<AnswerWay | DraftWay, boolean> = {
  button: true,
  keyboard: true,
  swipe: true,
  blank: true,
  copy: true,
  ai: true,
  file: true,
  import: true,
  "new-version": true,
  "account-copy": true,
  duplicate: true,
};

export const POSTHOG_FILTERS: Record<keyof QuizFilters, boolean> = {
  query: true,
  resultKinds: true,
  tags: true,
  lengths: true,
  sort: true,
};

export const POSTHOG_TABS: Record<QuizDraftTab, boolean> = {
  basics: true,
  questions: true,
  results: true,
};

export const POSTHOG_ACTIONS: Record<EditorAction, boolean> = {
  create: true,
  import: true,
  copy: true,
  "new-version": true,
  duplicate: true,
  export: true,
  delete: true,
  save: true,
  "account-save": true,
  send: true,
  withdraw: true,
  publish: true,
};

// Two reasons are facts about the account, not about the app: the event goes
// without them.
export const POSTHOG_REASONS: Record<FailureReason, boolean> = {
  suspended: false,
  "mfa-enabled": false,
  failed: true,
  conflict: true,
  forbidden: true,
  "not-ready": true,
  "in-use": true,
  "unsupported-language": true,
  "changed-elsewhere": true,
  unreachable: true,
  "signed-out": true,
  "not-found": true,
  "in-review": true,
  "not-in-review": true,
  storage: true,
  remote: true,
  "source-changed": true,
  "languages-changed": true,
  offline: true,
  "not-a-quiz": true,
  "newer-version": true,
  cancelled: true,
  "provider-failed": true,
  "address-unverified": true,
  "account-mismatch": true,
  "account-conflict": true,
  "invalid-credentials": true,
  "email-not-verified": true,
  "rate-limited": true,
  "mfa-expired": true,
  "invalid-email": true,
  "invalid-code": true,
  expired: true,
  invalid: true,
  "terms-outdated": true,
  "captcha-failed": true,
  "captcha-unavailable": true,
};

// What the library keeps in the browser: its record, the visit, and whether
// it may run.
export const POSTHOG_STORAGE_PATTERN = /^(ph_|__ph_)/;
