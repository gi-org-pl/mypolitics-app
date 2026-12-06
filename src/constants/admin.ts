import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type {
  AccountRole,
  AccountStatus,
  AdminQuizFilter,
  AdminQuizMove,
  AdminTab,
  SurveyReviewStatus,
} from "@/types/admin";

// The admin endpoints of the API, relative to its base address.
export const ADMIN_ENDPOINTS = {
  surveys: "/v1/survey/all",
  survey: (surveyId: string) => `/v1/survey/${encodeURIComponent(surveyId)}`,
  surveyStatus: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/status`,
  surveyOwner: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/owner`,
  accounts: "/v1/account",
  account: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}`,
  accountAudit: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}/audit`,
  accountStatus: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}/status`,
  accountMfa: (accountId: string) =>
    `/v1/account/${encodeURIComponent(accountId)}/mfa`,
} as const;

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
  { id: "accounts", label: msg`Konta` },
];

export interface AdminQuizFilterEntry {
  id: AdminQuizFilter;
  label: MessageDescriptor;
  statuses: SurveyReviewStatus[]; // the statuses the filter lets through
}

// The filters of the quiz list, in their order; the first is the default:
// what waits for a review.
export const ADMIN_QUIZ_FILTERS: AdminQuizFilterEntry[] = [
  { id: "in-review", label: msg`Do sprawdzenia`, statuses: ["IN_REVIEW"] },
  { id: "approved", label: msg`Opublikowane`, statuses: ["APPROVED"] },
  { id: "draft", label: msg`Szkice`, statuses: ["DRAFT"] },
  {
    id: "all",
    label: msg`Wszystkie`,
    statuses: ["IN_REVIEW", "APPROVED", "DRAFT"],
  },
];

// The status each move of the review leaves the quiz in.
export const ADMIN_QUIZ_MOVE_STATUS: Record<AdminQuizMove, SurveyReviewStatus> =
  {
    approve: "APPROVED",
    "send-back": "DRAFT",
    unpublish: "DRAFT",
  };

// The moves the API allows an admin from each status, in the order of the
// buttons: sending back before approving, so the primary action comes last.
export const ADMIN_QUIZ_MOVES: Record<SurveyReviewStatus, AdminQuizMove[]> = {
  IN_REVIEW: ["send-back", "approve"],
  DRAFT: ["approve"],
  APPROVED: ["unpublish"],
};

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

// How many entries one page of the history of an account shows.
export const ADMIN_AUDIT_PAGE_SIZE = 20;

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
