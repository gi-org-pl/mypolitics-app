import type { Account } from "@/types/auth";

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
