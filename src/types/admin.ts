import type { Account } from "@/types/auth";
import type { Survey } from "@/types/survey";

// Whether the person may use the moderation panel. Every admin route of the
// API needs the ADMIN role in a Google session: in a password session the
// API withholds the role, so such an admin is asked for Google first.
export type AdminAccess =
  | { status: "loading" }
  | { status: "signed-out" }
  | { status: "forbidden" } // signed in without the ADMIN role
  | { status: "google-required" } // ADMIN, but signed in with a password
  | { status: "failed" } // the session could not be read
  | { status: "granted"; account: Account };

// The parts of the panel, one tab each.
export type AdminTab = "quizzes" | "accounts";

// The review status of a quiz in the API.
export type SurveyReviewStatus = "DRAFT" | "IN_REVIEW" | "APPROVED";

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
  | { kind: "not-found" }
  | { kind: "conflict"; message?: string } // refused in the current state
  | { kind: "invalid"; fields: string[] }
  | { kind: "failed" }; // no answer, or one the app cannot read

export type AdminSurveysOutcome =
  | { kind: "listed"; surveys: AdminSurvey[] }
  | AdminFailure;

// The filter of the quiz list, kept in the address.
export type AdminQuizFilter = "in-review" | "approved" | "draft" | "all";

// A quiz as the review view shows it: the quiz as a taker meets it, its
// description and whether the public list shows it once approved.
export interface AdminSurveyDetails {
  survey: Survey;
  description?: string;
  isPublic?: boolean; // undefined when the API does not say
}

export type AdminSurveyDetailsOutcome =
  | { kind: "read"; details: AdminSurveyDetails }
  | AdminFailure;

// The three moves of the review: approve (from review or from a draft),
// send back to the author with a note, unpublish an approved quiz.
export type AdminQuizMove = "approve" | "send-back" | "unpublish";

// The status of a quiz after a move, as the API answers it.
export interface SurveyStatusChange {
  status: SurveyReviewStatus;
  reviewNote?: string;
}

export type SurveyStatusChangeOutcome =
  | { kind: "changed"; change: SurveyStatusChange }
  | AdminFailure;

export type SurveyOwnerOutcome = { kind: "assigned" } | AdminFailure;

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

// Where reading a quiz for its review stands. The status comes from the
// admin list, the rest from the quiz itself; the note is known only after a
// move of this visit.
export type AdminQuizState =
  | { kind: "loading" }
  | { kind: "failed"; refusal?: AdminRefusal }
  | { kind: "not-found" }
  | {
      kind: "ready";
      details: AdminSurveyDetails;
      status: SurveyReviewStatus;
      reviewNote?: string;
    };

// The dialogs of the review view.
export type AdminQuizDialog = AdminQuizMove | "owner";

// What the review view says after a step: the move done, the author
// assigned, or that the quiz changed meanwhile and was read again.
export type AdminQuizNotice = AdminQuizMove | "owner" | "conflict";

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
}

// The filters of the account list, kept in the address. A status or role
// left out lets every one through.
export interface AdminAccountFilters {
  search: string;
  status?: AccountStatus;
  role?: AccountRole;
  page: number; // from 1
}
