import type { z } from "zod";

import type {
  ownedQuizSchema,
  ownedQuizStatusSchema,
} from "@/services/owner-quizzes/schemas/ownedQuiz";

export type OwnedQuiz = z.infer<typeof ownedQuizSchema>;
export type OwnedQuizStatus = z.infer<typeof ownedQuizStatusSchema>;

// The status of a quiz in the author's words - one vocabulary for the
// drafts of this browser and the quizzes of the account.
export type MyQuizStatus =
  | "returned" // on the account, sent back with a reviewer's note
  | "draft"
  | "in-review"
  | "published" // approved and on the public list
  | "unlisted"; // approved, reachable only by its link

// Where the quiz is kept: this browser's draft store, or the account.
export type MyQuizSource = "device" | "account";

// One entry of the author's quiz list (the /editor page).
export interface MyQuiz {
  id: string;
  source: MyQuizSource;
  title?: string;
  status: MyQuizStatus;
  reviewNote?: string;
  changedAt: string; // ISO 8601
  questionCount?: number;
  orientationCount?: number;
}

export type MyQuizzesSort = "status" | "changed" | "title";

// What the account part of the list is doing.
export type MyQuizzesAccountState =
  | "signed-out"
  | "loading"
  | "ready"
  | "failed";

export interface MyQuizzesState {
  isLoading: boolean; // until the drafts of this browser are read
  quizzes: MyQuiz[];
  account: MyQuizzesAccountState;
  retry: () => void; // reads the account's quizzes again
}

export type QuizStatusChangeResult =
  | { ok: true; status: OwnedQuizStatus; reviewNote: string | null }
  | {
      ok: false;
      error: "signed-out" | "forbidden" | "not-found" | "conflict" | "failed";
    };
