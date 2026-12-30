import type { Account } from "@/types/auth";
import type { QuizDraft } from "@/types/quiz-draft";
import type { QuizTag } from "@/types/quiz-tags";
import type { Survey } from "@/types/survey";

// Whether the person may use the moderation panel. The quiz review of the
// API needs the ADMIN or the REVIEWER role, the accounts the ADMIN role, each
// in a Google session: in a password session the API withholds the roles, so
// such a moderator is asked for Google first. What a granted moderator sees
// of the panel follows from the roles of the account.
export type AdminAccess =
  | { status: "loading" }
  | { status: "signed-out" }
  | { status: "forbidden" } // signed in without ADMIN or REVIEWER
  | { status: "google-required" } // a moderator signed in with a password
  | { status: "failed" } // the session could not be read
  | { status: "granted"; account: Account };

// The parts of the panel, one tab each.
export type AdminTab = "quizzes" | "accounts";

// The review status of a quiz in the API (mypolitics-survey-producer-api
// #523): the author moves it between DRAFT and READY_FOR_REVIEW; a reviewer
// publishes it, sends it back for fixes or rejects it, and removes a
// published one; a published quiz is retired when its new version is
// published. REJECTED and REMOVED are final.
export type SurveyReviewStatus =
  | "DRAFT"
  | "READY_FOR_REVIEW"
  | "BACK_FOR_FIXES"
  | "PUBLISHED"
  | "NEWER_VERSION_PUBLISHED"
  | "REJECTED"
  | "REMOVED";

// A quiz as the admin list of the API describes it - nothing more is there:
// no author, no visibility, no dates.
export interface AdminSurvey {
  id: string;
  title: string;
  status: SurveyReviewStatus;
}

// Why a request of the panel failed, in the terms the views answer to.
export type AdminFailure =
  | { kind: "signed-out" } // the session ended meanwhile
  | { kind: "google-required" } // the admin role needs a Google session
  | { kind: "forbidden" }
  | { kind: "reviewer-required" } // a review move by an account without REVIEWER
  | { kind: "not-found" }
  | { kind: "conflict"; message?: string } // refused in the current state
  | { kind: "invalid"; fields: string[] }
  | { kind: "failed" }; // no answer, or one the app cannot read

export type AdminSurveysOutcome =
  | { kind: "listed"; surveys: AdminSurvey[] }
  | AdminFailure;

// The type of a quiz in the API: one of myPolitics or one of the community.
export type SurveyType = "OFFICIAL" | "COMMUNITY";

// A quiz of the review queue of the API (GET /v1/survey/review-queue, ADMIN
// or REVIEWER): the title in the language asked for, and what the review
// needs to know about it.
export interface ReviewQueueItem extends AdminSurvey {
  type?: SurveyType; // undefined: a type the app does not know yet
  isPublic: boolean; // whether the public list shows it once published
  tags: string[];
  slugs: string[]; // the addresses of the quiz, the main one first
  ownerAccountId?: string; // none: the quiz has no author
  previousVersionId?: string; // the published quiz this one is a new version of
  reviewNote?: string; // the last reason of a reviewer
  createdAt: string; // ISO timestamp
}

// What the review queue is asked for; every part is optional. Without
// statuses the API lists what waits for a review.
export interface ReviewQueueQuery {
  statuses?: readonly SurveyReviewStatus[];
  type?: SurveyType;
  tags?: string[];
  search?: string; // the title contains it, ignoring case and diacritics
  language?: string;
  page?: number;
  pageSize?: number;
}

// A page of the review queue, oldest first.
export interface ReviewQueuePage {
  items: ReviewQueueItem[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export type ReviewQueueOutcome =
  | { kind: "listed"; page: ReviewQueuePage }
  | AdminFailure;

// Reading the review state of one quiz (GET /v1/survey/:id/review): the quiz
// as the review queue has it, in any status.
export type SurveyReviewOutcome =
  | { kind: "read"; item: ReviewQueueItem }
  | AdminFailure;

// The filter of the quiz list, kept in the address.
export type AdminQuizFilter =
  | "in-review"
  | "approved"
  | "draft"
  | "closed"
  | "all";

// The filter, the topic, the search and the page of the quiz list, kept in
// the address.
export interface AdminQuizFilters {
  filter: AdminQuizFilter;
  tag?: QuizTag; // the topic the quizzes must have; none: any
  search: string; // the title contains it; asked of the review queue
  page: number; // from 1
}

// Where a list of the panel is: the page it shows and how many there are.
export interface AdminListPosition {
  page: number;
  totalPages: number;
}

// A quiz as the review view shows it: the quiz as a taker meets it and
// whether the public list shows it once published.
export interface AdminSurveyDetails {
  survey: Survey;
  isPublic?: boolean; // undefined when the API does not say
  slugs: string[]; // the addresses of the quiz, the main one first
}

export type AdminSurveyDetailsOutcome =
  | { kind: "read"; details: AdminSurveyDetails }
  | AdminFailure;

// The moves of a reviewer, each with a reason: publish, send back to the
// author for fixes or reject a quiz in review, remove a published one.
// Rejecting and removing are final.
export type AdminQuizMove = "approve" | "send-back" | "reject" | "remove";

// The status of a quiz after a move, as the API answers it.
export interface SurveyStatusChange {
  status: SurveyReviewStatus;
  reviewNote?: string;
}

export type SurveyStatusChangeOutcome =
  | { kind: "changed"; change: SurveyStatusChange }
  | AdminFailure;

export type SurveyOwnerOutcome = { kind: "assigned" } | AdminFailure;

export type SurveyPublicOutcome = { kind: "public" } | AdminFailure;

// The tags of a quiz after they were set, as the API keeps them.
export type SurveyTagsOutcome =
  | { kind: "saved"; tags: string[] }
  | AdminFailure;

// The slugs of a quiz after they were set, as the API keeps them, or why
// the API refused them: some belong to another quiz (409), or are reserved -
// shaped like an identifier or a word of the API's own addresses (422) -
// each with the slugs the API named.
export type SurveySlugsOutcome =
  | { kind: "saved"; slugs: string[] }
  | { kind: "taken"; slugs: string[] }
  | { kind: "reserved"; slugs: string[] }
  | AdminFailure;

// Why the last save of the slugs of a quiz failed.
export type SurveySlugsFailure = Exclude<SurveySlugsOutcome, { kind: "saved" }>;

// Setting the type of a quiz in the API.
export type SurveyTypeOutcome = { kind: "saved" } | AdminFailure;

// Setting the type of a quiz from its review, which takes a quiz in review
// back to a draft for the time of the save: "withdrawn" when it could not be
// sent for review again and is a draft now, whether or not the type was saved.
export type AdminQuizTypeOutcome =
  | SurveyTypeOutcome
  | { kind: "withdrawn"; isTypeSaved: boolean };

// Why the last save of the type of a quiz failed.
export type AdminQuizTypeFailure = Exclude<
  AdminQuizTypeOutcome,
  { kind: "saved" }
>;

// The status and roles of an account in the API.
export type AccountStatus = "ACTIVE" | "SUSPENDED";
export type AccountRole = "CREATOR" | "REVIEWER" | "ADMIN";

// An account as the admin endpoints of the API describe it. The name is
// private: the API uses it in its e-mails.
export interface AdminAccount {
  id: string;
  email: string;
  name?: string;
  roles: AccountRole[];
  status: AccountStatus;
  emailVerified: boolean;
  mfaEnabled: boolean;
  createdAt: string; // YYYY-MM-DD
  lastSignIn?: AccountSignIn; // none until the API has recorded one
  suspension?: AccountSuspension; // while suspended, as the API tells it
}

// What the account list is asked for; every part is optional.
export interface AdminAccountQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: AccountStatus;
  role?: AccountRole;
}

export interface AdminAccountPage {
  accounts: AdminAccount[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export type AdminAccountsOutcome =
  | { kind: "listed"; page: AdminAccountPage }
  | AdminFailure;

// Where reading a quiz for its review stands. The status, the last note of
// a reviewer and the tags come from the review state, the rest from the quiz
// itself.
export type AdminQuizState =
  | { kind: "loading" }
  | { kind: "failed"; refusal?: AdminRefusal }
  | { kind: "not-found" }
  | {
      kind: "ready";
      details: AdminSurveyDetails;
      status: SurveyReviewStatus;
      type?: SurveyType; // undefined: a type the app does not know yet
      reviewNote?: string;
      tags: string[]; // as the API keeps them, those the app does not know included
      ownerAccountId?: string; // none when the quiz has no owner
      takesOverAddress?: boolean; // a new version gets the published one's
    };

// Where reading the whole content of a quiz, to be read as its author built
// it, stands.
export type QuizContentState =
  | { kind: "loading" }
  | { kind: "ready"; draft: QuizDraft }
  | { kind: "not-found" }
  | { kind: "failed" };

// Who the author (owner) of a quiz is, as its review shows it to an admin:
// nobody, or an account - while it is read, as read, or one that could not
// be read, named by its id only.
export type AdminQuizOwnerState =
  | { kind: "none" }
  | { kind: "loading"; accountId: string }
  | { kind: "account"; account: Pick<AdminAccount, "id" | "email" | "name"> }
  | { kind: "unknown"; accountId: string };

// The dialogs of the review view.
export type AdminQuizDialog = AdminQuizMove | "owner";

// What the review view says after a step: the move done, the author
// assigned, or that the quiz changed meanwhile and was read again.
export type AdminQuizNotice =
  | AdminQuizMove
  | "owner"
  | "owner-cleared"
  | "conflict";

// What the owner search of the review shows.
export type OwnerSearchState =
  | { kind: "idle" } // nothing typed yet
  | { kind: "loading" }
  | { kind: "listed"; accounts: AdminAccount[] }
  | { kind: "failed" };

// The refusals of the API that close the panel for the rest of the visit:
// the session ended, the admin role was taken away, Google is needed.
export type AdminRefusal = "signed-out" | "forbidden" | "google-required";

// What the /admin layout hands to the part of the panel it shows.
export interface AdminOutletContext {
  // A request of the part was refused: the guard shows what it shows on
  // arrival - the sign-in, the refusal or the Google sign-in.
  onRefusal: (refusal: AdminRefusal) => void;
  // The moderator signed in, once the guard let them in: the panel does not
  // let an admin act on their own account, and shows the steps that need
  // the ADMIN role to admins only.
  account?: Account;
}

// The filters of the account list, kept in the address. A status or role
// left out lets every one through.
export interface AdminAccountFilters {
  search: string;
  status?: AccountStatus;
  role?: AccountRole;
  page: number; // from 1
}

export type AdminAccountOutcome =
  | { kind: "read"; account: AdminAccount }
  | AdminFailure;

// What the history of an account records. ROLES_CHANGED comes from the
// Google Workspace groups at a Google sign-in, and a quiz is replaced by its
// newer version when that one is published; the others are steps of an
// admin or a reviewer.
export type AccountAuditAction =
  | "ROLES_CHANGED"
  | "SUSPENDED"
  | "REINSTATED"
  | "OWNER_ASSIGNED"
  | "SURVEY_PUBLISHED"
  | "SURVEY_SENT_BACK_FOR_FIXES"
  | "SURVEY_REJECTED"
  | "SURVEY_REMOVED"
  | "SURVEY_REPLACED_BY_NEWER_VERSION"
  | "MFA_RESET";

// The entries of the history that are steps on a quiz.
export type AccountAuditQuizAction = Extract<
  AccountAuditAction,
  | "OWNER_ASSIGNED"
  | "SURVEY_PUBLISHED"
  | "SURVEY_SENT_BACK_FOR_FIXES"
  | "SURVEY_REJECTED"
  | "SURVEY_REMOVED"
  | "SURVEY_REPLACED_BY_NEWER_VERSION"
>;

// One entry of the history of an account: the account acted, or was acted
// on. The API names accounts and quizzes by their ids only.
export interface AccountAuditEntry {
  id: string;
  action?: AccountAuditAction; // undefined: an action the app does not know yet
  actorAccountId?: string; // none: done automatically
  targetAccountId?: string;
  reason: string;
  createdAt: string; // ISO timestamp, exact
  surveyId?: string; // the quiz of a quiz step
  roles?: { previous: AccountRole[]; next: AccountRole[] }; // ROLES_CHANGED
}

export interface AccountAuditPage {
  entries: AccountAuditEntry[]; // newest first
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export type AccountAuditOutcome =
  | { kind: "listed"; page: AccountAuditPage }
  | AdminFailure;

export type AccountStatusOutcome =
  | { kind: "changed"; account: AdminAccount }
  | AdminFailure;

export type AccountMfaResetOutcome = { kind: "reset" } | AdminFailure;

// Where reading one account for its view stands.
export type AdminAccountState =
  | { kind: "loading" }
  | { kind: "failed"; refusal?: AdminRefusal }
  | { kind: "not-found" }
  | { kind: "ready"; account: AdminAccount };

// One page of the history of an account, with the names of the other
// accounts and the titles of the quizzes it mentions - those that could be
// read; the others are left out.
export interface AdminAccountHistory {
  entries: AccountAuditEntry[];
  page: number;
  totalPages: number;
  names: Record<string, string>; // account id -> name, or e-mail without one
  titles: Record<string, string>; // quiz id -> title
}

export type AdminAccountHistoryState =
  | { kind: "loading" }
  | { kind: "failed"; refusal?: AdminRefusal }
  | { kind: "ready"; history: AdminAccountHistory };

// The ways to sign in the API records.
export type SignInMethod = "password" | "google";

// One sign-in; the method is left out when the app does not know it yet.
export interface AccountSignIn {
  method?: SignInMethod;
  signedInAt: string; // ISO timestamp
}

// One session that has not expired yet. Sessions older than the API's
// record of their start have no start.
export interface AccountSession {
  id: string;
  method?: SignInMethod;
  startedAt?: string; // ISO timestamp
  expiresAt: string; // ISO timestamp
}

// One page of a list of the account's sign-ins or sessions.
export interface AccountActivityPage<Item> {
  items: Item[];
  page: number;
  totalPages: number;
}

export type AccountActivityOutcome<Item> =
  | { kind: "listed"; page: AccountActivityPage<Item> }
  | AdminFailure;

export type AdminAccountActivityState<Item> =
  | { kind: "loading" }
  | { kind: "failed"; refusal?: AdminRefusal }
  | { kind: "ready"; page: AccountActivityPage<Item> };

// The suspension of an account: the reason and the moment it was made.
export interface AccountSuspension {
  reason: string;
  createdAt: string; // ISO timestamp
}

// The steps of the account view, one dialog each.
export type AdminAccountDialog = "suspend" | "reinstate" | "mfa-reset";

// What the account view says after a step: the step done, or that the
// account changed meanwhile and was read again.
export type AdminAccountNotice = AdminAccountDialog | "conflict";
