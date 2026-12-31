import type {
  MfaSignInOutcome,
  PasswordSignInOutcome,
  RegisterOutcome,
  SignInError,
  SignInMethod,
} from "@/types/auth";
import type { AccountSyncState, DraftStoreError } from "@/types/draft-store";
import type {
  MyQuizFailureReason,
  MyQuizTaskKind,
  MyQuizzesImportProblem,
} from "@/types/my-quizzes";
import type { QuizDraftTab } from "@/types/quiz-draft";
import type { QuizFilters } from "@/types/quiz-filters";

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
  | "result_shared" // a link that shares a result was copied
  | "quiz_setting_changed" // an option of the questionnaire was changed
  | "quiz_restarted" // the answers were cleared to take the quiz from the start
  | "answer_way_used" // a way of answering was used, once per way in a session
  | "study_answered" // the offer to take part in the study was answered
  | "quiz_list_filtered" // a quiz list was searched, narrowed or sorted
  | "file_downloaded" // a material, the picture of a result or a quiz file was saved
  | "editor_way_chosen" // a way to start a quiz was picked
  | "editor_draft_created" // a quiz to edit came to be
  | "editor_tab_opened" // a tab of the editor was opened, once per tab of a quiz
  | "editor_draft_saved" // the first save of a quiz since the page was loaded
  | "editor_quiz_sent" // a quiz went to review
  | "editor_quiz_withdrawn" // a quiz was taken back from review
  | "editor_failed" // something in the editor did not work
  | "quiz_published" // a quiz or its new version is public
  | "sign_in_failed" // a sign-in ended without an account
  | "sign_up_failed"; // the API refused a registration form

// The ways to answer a question.
export type AnswerWay = "button" | "keyboard" | "swipe";

// The ways a quiz to edit comes to be: the four of the start screen, and those
// of the author's list.
export type DraftWay =
  | "blank"
  | "copy"
  | "ai"
  | "file"
  | "import"
  | "new-version"
  | "account-copy"
  | "duplicate";

// What was tried in the editor when it failed.
export type EditorAction =
  MyQuizTaskKind | "create" | "import" | "save" | "account-save" | "publish";

// Why something failed, by the code the app has for it.
export type FailureReason =
  | MyQuizFailureReason
  | DraftStoreError
  | Extract<AccountSyncState, "offline" | "failed" | "conflict">
  | MyQuizzesImportProblem
  | SignInError["kind"]
  | Exclude<PasswordSignInOutcome["kind"], "signed-in" | "mfa-required">
  | Exclude<MfaSignInOutcome["kind"], "signed-in">
  | Exclude<RegisterOutcome["kind"], "accepted">;

// What an event for PostHog may carry; `toAllowedEvent` drops the rest.
export interface PosthogEventParams extends AnalyticsEventParams {
  // The address of the page, as analytics may see it (`toAnalyticsLocation`).
  page_location?: string;
  percent?: QuizProgressPercent;
  // The last part answered before the quiz was left.
  last_percent?: QuizLastPercent;
  channel?: "link";
  setting?: "checkpoints" | "swipe" | "saved-data";
  value?: "on" | "off";
  way?: AnswerWay | DraftWay;
  choice?: "joined" | "declined";
  // Which control of a quiz list, never what was typed or chosen in it.
  filter?: keyof QuizFilters;
  // A file of the app by its identifier, or the kind of one a person made.
  file?: string;
  tab?: QuizDraftTab;
  place?: "device" | "account";
  action?: EditorAction;
  reason?: FailureReason;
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
