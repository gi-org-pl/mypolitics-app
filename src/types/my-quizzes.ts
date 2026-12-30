import type { z } from "zod";
import type {
  ownedQuizSchema,
  ownedQuizStatusSchema,
  surveyNotReadySchema,
} from "@/services/owner-quizzes/schemas/ownedQuiz";
import type { AvatarValue } from "@/types/avatar";
import type { DraftImportResult } from "@/types/draft-file";
import type { KeptCopyReason } from "@/types/draft-store";

export type OwnedQuiz = z.infer<typeof ownedQuizSchema>;
export type OwnedQuizStatus = z.infer<typeof ownedQuizStatusSchema>;

// One thing the API says keeps a quiz from review.
export type SurveyReviewProblem = z.infer<
  typeof surveyNotReadySchema
>["context"]["problems"][number];

// The status of a quiz in the author's words - one vocabulary for the
// drafts of this browser and the quizzes of the account.
export type MyQuizStatus =
  | "returned" // sent back for fixes, with the reviewer's note
  | "draft"
  | "in-review"
  | "published" // published and on the public list
  | "unlisted" // published, reachable only by its link
  | "rejected" // rejected for good, with the reviewer's reason
  | "removed" // taken off for good after publication, with the reason
  | "replaced"; // a published version a newer one replaced, shown greyed out

// The statuses the owner may ask the API for: send for review, take back.
export type OwnerQuizMove = Extract<
  OwnedQuizStatus,
  "READY_FOR_REVIEW" | "DRAFT"
>;

// Where the quiz is kept: this browser's draft store, or the account.
export type MyQuizSource = "device" | "account";

// Which version of which quiz of the account an entry is.
export interface MyQuizVersion {
  id: string; // of the account's quiz, also of the one a draft of this browser became; the entry's key of a draft that has none
  previousVersionId?: string; // the version it was made from
  createdAt: string; // ISO 8601
}

// One quiz of the author's list (the /editor page), or one version of it.
export interface MyQuiz {
  id: string;
  source: MyQuizSource;
  title?: string;
  status: MyQuizStatus;
  reviewNote?: string;
  address?: string; // of the page of a published quiz of the account: its main slug, or its identifier while it has none
  publishedId?: string; // of the account's published quiz a draft of this browser became, once the account's list has it
  changedAt: string; // ISO 8601
  version?: MyQuizVersion; // none for a draft that is a quiz of its own
  questionCount?: number;
  orientationCount?: number;
  hasAccountCopy?: boolean; // of a draft of this browser: the account has a copy that is deleted with it
}

// One entry of the author's quiz list: a quiz with its versions.
export interface MyQuizGroup {
  front: MyQuiz; // the newest version
  earlier: MyQuiz[]; // the others, newest first
  live?: MyQuiz; // the version people take, one of them all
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
  retry: (deletedId?: string) => void; // reads the list again, without a quiz just deleted from the account
}

// What the API answers to the owner's status change.
export interface QuizStatusChange {
  status: OwnedQuizStatus;
  reviewNote: string | null;
}

// A send for review the API refuses because the quiz is not complete
// ("not-ready") lists every problem it found.
export type QuizStatusChangeResult =
  | ({ ok: true } & QuizStatusChange)
  | { ok: false; error: "not-ready"; problems: SurveyReviewProblem[] }
  | {
      ok: false;
      error:
        | "signed-out"
        | "forbidden"
        | "not-found"
        | "conflict"
        | "unreachable" // no answer came
        | "failed"; // any other refusal
    };

// What the API answers when the owner starts a new version of a published
// quiz: the survey of the version to edit - new, or the one already in
// progress - or why not.
export type NewVersionResult =
  | { ok: true; surveyId: string }
  | {
      ok: false;
      error: "signed-out" | "forbidden" | "not-found" | "conflict" | "failed";
    };

// The status filters of the list: everything, or one status group. Published
// quizzes are one group, whether listed or reachable only by their link.
export type MyQuizzesFilter =
  | "all"
  | "returned"
  | "draft"
  | "in-review"
  | "published"
  | "rejected"
  | "removed"
  | "replaced";

// One orientation of a quiz, as the list draws it.
export interface MyQuizPreviewOrientation {
  imageUrl?: string;
  color?: string;
  avatar?: AvatarValue; // drawn in place of the image, as everywhere in the app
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

// What the author's list asks of this browser's drafts and of the API for
// one quiz. Each answers whether it worked; none throws.
export interface MyQuizOperations {
  duplicate: (quizId: string) => Promise<boolean>; // a new draft beside it
  exportFile: (quizId: string) => Promise<boolean>; // saved as a `.json` file
  remove: (quizId: string) => Promise<MyQuizRemoval>; // a draft of this browser
  withdrawDraft: (quizId: string) => Promise<boolean>; // a draft of this browser, back from review
  checkDraft: (quizId: string) => Promise<MyQuizDraftCheck | undefined>; // a draft of this browser, before a send
  sendDraft: (quizId: string) => Promise<MyQuizTaskOutcome>; // a draft of this browser, for review
  checkAccount: () => Promise<MyQuizAccountCheck>;
  changeStatus: (
    quizId: string,
    status: OwnerQuizMove,
  ) => Promise<QuizStatusChangeResult>; // a quiz of the account
  deleteQuiz: (quizId: string) => Promise<QuizDeleteResult>; // a draft of the account
  importFile: (file: File) => Promise<DraftImportResult>;
}

// How deleting a draft of this browser ended: deleted, deleted while the
// account kept its copy (and why), not deleted, or not deleted because the
// account did not answer about the copy.
export type MyQuizRemoval =
  boolean | "unreachable" | { keptCopy: KeptCopyReason };

// A deleted draft of this browser whose copy the account kept.
export interface MyQuizKeptCopy {
  quiz: MyQuiz;
  reason: KeptCopyReason;
}

// What the API answers when the owner deletes a draft of the account.
export type QuizDeleteResult =
  | { ok: true }
  | {
      ok: false;
      error:
        | "signed-out"
        | "forbidden"
        | "not-found"
        | "conflict"
        | "unreachable" // no answer came
        | "failed"; // any other refusal
    };

// What the author can do with a quiz of the list besides opening it; the
// "more" menu offers each where the quiz's status and place allow it.
export interface MyQuizHandlers {
  onCopy: (quizId: string) => void; // a quiz of the account into this browser
  onNewVersion: (quiz: MyQuiz) => void; // a published quiz of the account - listed as itself or as the draft it was made from - edited as a new version
  onDuplicate: (quizId: string) => void;
  onExport: (quizId: string) => void;
  onDelete: (quiz: MyQuiz) => void; // asks first
  onSend: (quiz: MyQuiz) => void;
  onWithdraw: (quiz: MyQuiz) => void;
}

// What the list may be doing with one quiz.
export type MyQuizTaskKind =
  | "copy"
  | "new-version"
  | "duplicate"
  | "export"
  | "delete"
  | "send"
  | "withdraw";

// Why a deletion or a status change was refused, when the author is told more
// than that it did not work.
export type MyQuizFailureReason =
  | "conflict" // the quiz got answers or changed meanwhile
  | "forbidden" // not theirs to change
  | "not-ready" // incomplete for review
  | "in-use" // the account's copy still uses what the draft removed
  | "unsupported-language" // a language the API does not have
  | "changed-elsewhere" // another device changed the account's copy
  | "unreachable" // the API does not answer
  | "signed-out"; // the session has ended

// A task on one quiz that did not work, and the way to try it again.
export interface MyQuizFailure {
  quizKey: string; // see getMyQuizKey
  kind: MyQuizTaskKind;
  reason?: MyQuizFailureReason;
  retry: () => void;
}

// How a task on one quiz ended: done, not done, or refused with a reason.
export type MyQuizTaskOutcome = boolean | MyQuizFailureReason;

// What stands between a draft of this browser and a send from the list.
export interface MyQuizDraftCheck {
  blockingCount: number; // the things to complete first
  needsChoice: boolean; // a new quiz, or a new version of a published one: chosen in the editor
}

// Whether the API answers, and to whom.
export type MyQuizAccountCheck = "signed-in" | "signed-out" | "unreachable";

// Why a batch of sends stopped before its end.
export type MyQuizzesSendStop = Exclude<MyQuizAccountCheck, "signed-in">;

// How far a batch of sends is: the quiz on its way and its place, from 1.
export interface MyQuizzesSendProgress {
  quizKey: string;
  position: number;
  total: number;
}

// A quiz of the list while the author chooses which ones to send.
export interface MyQuizChoice {
  canChoose: boolean; // not once it is sent, nor while something stands in the way
  isChosen: boolean;
  isSending: boolean; // on its way now
  isLocked: boolean; // the batch runs, the choice is made
  check?: MyQuizDraftCheck; // of a draft of this browser
  onToggle: () => void;
}

// The task running on one quiz.
export interface MyQuizBusy {
  quizKey: string;
  kind: MyQuizTaskKind;
}

// Why a quiz file did not become a draft, in the words the author is told.
export type MyQuizzesImportProblem = "not-a-quiz" | "newer-version" | "storage";

// The picked files that did not become drafts for one reason.
export interface MyQuizzesImportFailure {
  problem: MyQuizzesImportProblem;
  fileNames: string[];
}
