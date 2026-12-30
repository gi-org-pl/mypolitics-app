import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { PATHS } from "@/constants/paths";
import type {
  AccountAuditQuizAction,
  AccountRole,
  AccountStatus,
  AdminQuizFilter,
  AdminQuizMove,
  AdminTab,
  SignInMethod,
  SurveyReviewStatus,
} from "@/types/admin";

// The admin endpoints of the API, relative to its base address.
export const ADMIN_ENDPOINTS = {
  surveys: "/v1/survey/all",
  reviewQueue: "/v1/survey/review-queue",
  surveyReview: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/review`,
  survey: (surveyId: string) => `/v1/survey/${encodeURIComponent(surveyId)}`,
  surveyStatus: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/status`,
  surveyOwner: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/owner`,
  surveyTags: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/tags`,
  surveySlugs: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/slugs`,
  projectHistory: (projectId: string) =>
    `/v1/project/${encodeURIComponent(projectId)}/history`,
  accounts: "/v1/account",
  account: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}`,
  accountAudit: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}/audit`,
  accountSignIns: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}/sign-ins`,
  accountSessions: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}/sessions`,
  accountStatus: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}/status`,
  accountMfa: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}/mfa`,
} as const;

// Every review status of the API, in the order of the full list's filter.
export const SURVEY_REVIEW_STATUSES = [
  "READY_FOR_REVIEW",
  "PUBLISHED",
  "DRAFT",
  "BACK_FOR_FIXES",
  "REJECTED",
  "REMOVED",
  "NEWER_VERSION_PUBLISHED",
] as const satisfies readonly SurveyReviewStatus[];

// How many quizzes one page of the review queue has: the most the API gives
// at once.
export const REVIEW_QUEUE_PAGE_SIZE = 100;

// How many versions of a project are read at once: the most the API gives.
export const PROJECT_VERSIONS_PAGE_SIZE = 100;

// The status whose quizzes the tab of what waits for a review counts.
export const WAITING_QUIZ_STATUS: SurveyReviewStatus = "READY_FOR_REVIEW";

// How long typing in the quiz search has to pause before the review queue is
// asked for the title, in ms.
export const ADMIN_QUIZ_SEARCH_DELAY_MS = 300;

// The longest reason or note the API takes (PUT status, owner).
export const ADMIN_REASON_MAX_LENGTH = 500;

// The most accounts the owner search shows at once.
export const OWNER_SEARCH_PAGE_SIZE = 8;

// How long typing has to pause before the owner search asks, in ms.
export const OWNER_SEARCH_DELAY_MS = 300;

// The context.reason of the API's refusal of an admin role in a session that
// did not start with Google.
export const GOOGLE_SIGN_IN_REQUIRED_REASON = "google_sign_in_required";

// The tabs of the panel, in their order.
export const ADMIN_TABS: { id: AdminTab; label: MessageDescriptor }[] = [
  { id: "quizzes", label: msg`Quizy` },
  { id: "statistics", label: msg`Statystyki` },
  { id: "accounts", label: msg`Konta` },
];

// The parts of the panel each moderator gets: an admin every part, a
// reviewer who is not an admin all but the accounts. Admin and reviewer are
// separate competencies.
export const ADMIN_PANEL_TABS: Record<"admin" | "reviewer", AdminTab[]> = {
  admin: ["quizzes", "statistics", "accounts"],
  reviewer: ["quizzes", "statistics"],
};

// Where each tab leads.
export const ADMIN_TAB_PATHS: Record<AdminTab, string> = {
  quizzes: PATHS.adminQuizzes(),
  statistics: PATHS.adminStatistics,
  accounts: PATHS.adminAccounts,
};

export interface AdminQuizFilterEntry {
  id: AdminQuizFilter;
  label: MessageDescriptor;
  statuses: SurveyReviewStatus[]; // the statuses the filter lets through
}

// The filters of the quiz list, in their order; the first is the default:
// what waits for a review. Drafts are with their authors, sent back or not;
// closed are the quizzes the review ended for good and the versions newer
// ones replaced.
export const ADMIN_QUIZ_FILTERS: AdminQuizFilterEntry[] = [
  {
    id: "in-review",
    label: msg`Do sprawdzenia`,
    statuses: ["READY_FOR_REVIEW"],
  },
  { id: "approved", label: msg`Opublikowane`, statuses: ["PUBLISHED"] },
  { id: "draft", label: msg`Szkice`, statuses: ["DRAFT", "BACK_FOR_FIXES"] },
  {
    id: "closed",
    label: msg`Zamknięte`,
    statuses: ["REJECTED", "REMOVED", "NEWER_VERSION_PUBLISHED"],
  },
  {
    id: "all",
    label: msg`Wszystkie`,
    statuses: [...SURVEY_REVIEW_STATUSES],
  },
];

// The status each move of the review leaves the quiz in.
export const ADMIN_QUIZ_MOVE_STATUS: Record<AdminQuizMove, SurveyReviewStatus> =
  {
    approve: "PUBLISHED",
    "send-back": "BACK_FOR_FIXES",
    reject: "REJECTED",
    remove: "REMOVED",
  };

// The moves the API allows a reviewer from each status, in the order of the
// buttons: the final ones first, then sending back, so the primary action -
// publishing - comes last. A quiz with its author, or closed, has none.
export const ADMIN_QUIZ_MOVES: Record<SurveyReviewStatus, AdminQuizMove[]> = {
  READY_FOR_REVIEW: ["reject", "send-back", "approve"],
  PUBLISHED: ["remove"],
  DRAFT: [],
  BACK_FOR_FIXES: [],
  NEWER_VERSION_PUBLISHED: [],
  REJECTED: [],
  REMOVED: [],
};

// The statuses in which an admin may change the type of a quiz: the API edits
// the first two, and a quiz in review by way of a draft (`saveQuizType`).
export const QUIZ_TYPE_STATUSES: readonly SurveyReviewStatus[] = [
  "DRAFT",
  "BACK_FOR_FIXES",
  "READY_FOR_REVIEW",
];

// How many accounts one page of the account list shows.
export const ADMIN_ACCOUNTS_PAGE_SIZE = 20;

// The longest search the account list of the API takes.
export const ADMIN_ACCOUNT_SEARCH_MAX_LENGTH = 254;

// How long typing has to pause before the account list is asked again, in ms.
export const ADMIN_ACCOUNT_SEARCH_DELAY_MS = 300;

// The words of the status of an account, in the order of the filter.
export const ACCOUNT_STATUS_LABELS: Record<AccountStatus, MessageDescriptor> = {
  ACTIVE: msg`Aktywne`,
  SUSPENDED: msg`Zawieszone`,
};

// The words of the roles of an account, the widest first: the order in
// which an account's roles are listed and the role filter offers them.
export const ACCOUNT_ROLE_LABELS: Record<AccountRole, MessageDescriptor> = {
  ADMIN: msg`Administrator`,
  REVIEWER: msg`Recenzent`,
  CREATOR: msg`Autor`,
};

// The entries of the history of an account that are steps on a quiz: its
// author assigned, and the moves of its review.
export const AUDIT_QUIZ_ACTIONS: readonly AccountAuditQuizAction[] = [
  "OWNER_ASSIGNED",
  "SURVEY_PUBLISHED",
  "SURVEY_SENT_BACK_FOR_FIXES",
  "SURVEY_REJECTED",
  "SURVEY_REMOVED",
  "SURVEY_REPLACED_BY_NEWER_VERSION",
];

// How many entries one page of the history of an account shows.
export const ADMIN_AUDIT_PAGE_SIZE = 20;

// How many sign-ins or sessions one page of their lists shows.
export const ADMIN_ACTIVITY_PAGE_SIZE = 10;

// The words of the ways to sign in the API records.
export const SIGN_IN_METHOD_LABELS: Record<SignInMethod, MessageDescriptor> = {
  password: msg`Hasło`,
  google: msg`Google`,
};

// The refusals (409) of the account steps the view words itself; any other
// refusal means the account changed meanwhile.
export const ACCOUNT_CONFLICT_MESSAGES: Record<string, MessageDescriptor> = {
  "You cannot suspend your own account.": msg`Nie możesz zawiesić własnego konta.`,
  "At least one admin account must remain.": msg`Musi zostać co najmniej jeden aktywny administrator.`,
  "You cannot reset two-factor authentication on your own account.": msg`Nie możesz wyłączyć logowania dwuetapowego na własnym koncie.`,
  "Two-factor authentication is not enabled.": msg`Logowanie dwuetapowe jest już wyłączone.`,
};

// The refusal of a two-step reset on an account that has it off already:
// the account is read again, so the view stops offering the step.
export const MFA_NOT_ENABLED_MESSAGE =
  "Two-factor authentication is not enabled.";
