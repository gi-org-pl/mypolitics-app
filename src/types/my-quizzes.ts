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

// The status filters of the list: everything, or one status group. Approved
// quizzes are one group, whether listed or reachable only by their link.
export type MyQuizzesFilter =
  | "all"
  | "returned"
  | "draft"
  | "in-review"
  | "published";

// One orientation of a quiz, as the list draws it.
export interface MyQuizPreviewOrientation {
  imageUrl?: string;
  color?: string;
}

// What a card of the list reads about its quiz once it is on screen: the
// colours and orientations of its picture, and the counts the list entry does
// not carry (an account's quiz has none of them in the list).
export interface MyQuizPreview {
  colors: string[]; // the orientations' colours, in the quiz's order
  orientations: MyQuizPreviewOrientation[];
  questionCount?: number;
  resultCount?: number; // approved quizzes only
}

// What pressing a quiz of the list does: open a draft of this browser in
// the editor, or copy a quiz of the account here first and open the copy.
// A quiz with neither (waiting for review or approved, on the account) is
// only a card, with its menu.
export type MyQuizAction =
  | { kind: "open"; to: string }
  | { kind: "copy"; quizId: string };

// A list entry as the grid's card or as the phone's row.
export type MyQuizLayout = "card" | "row";
