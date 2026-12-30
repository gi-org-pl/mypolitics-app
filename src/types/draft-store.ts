import type { QuizDraft, QuizDraftStatus } from "@/types/quiz-draft";
import type { PublicationStatus } from "@/types/survey-publish";

// One line of "Moje quizy".
export interface DraftSummary {
  id: string;
  title?: string; // in the draft's default language
  status: QuizDraftStatus;
  updatedAt: string; // ISO 8601
  questionCount: number;
  orientationCount: number;
  reviewNote?: string; // a reviewer's note, until the next send
  source?: {
    surveyId: string;
    importedAt: string; // ISO 8601
  }; // the quiz on the API it was read from
  publication?: {
    surveyId: string;
    isPublic: boolean;
    status: PublicationStatus;
  }; // the copy on the API
}

export type DraftStoreError =
  | "not-found"
  | "conflict" // another tab or device saved first: reload, or export this version
  | "in-review" // a draft waiting for review takes no edits, only `withdraw`
  | "not-in-review"
  | "storage" // the browser refused the write (quota, private mode)
  | "remote" // the API did not take the change: the draft stays as it was
  | "unsupported-language" // a language the API does not have yet
  | "signed-out" // a send for review needs an account
  | "source-changed" // the published quiz is no longer one this session can replace
  | "languages-changed" // a new version keeps the languages of the published quiz
  | "in-use" // the API still uses an orientation or a category the draft removed
  | "not-ready" // the API found the quiz incomplete for review: `problems` say what
  | "account-conflict"; // another device changed the account's copy while this one has changes of its own

// One thing the API found missing or wrong when the draft was sent for
// review, in the draft's terms: the entity its path names - with the
// draft's id of it, when this browser knows it - and the field.
export interface DraftReviewProblem {
  code: string; // the API's `SurveyReviewProblemCode`
  entity: "quiz" | "category" | "orientation" | "question" | "module";
  entityId?: string;
  field: string; // "title", "text", "possibleAnswers", "copies", ...
}

export type DraftStoreResult =
  | { ok: true; revision: number }
  | {
      ok: false;
      error: DraftStoreError;
      revision?: number; // the stored revision on a conflict
      problems?: DraftReviewProblem[]; // with "not-ready"
    };

// Where the account's copy of a draft stands against the draft stored in
// this browser:
// - "off": the draft is not kept on the account - nobody is signed in, an
//   admin edits a quiz the admin does not own or the next version of a
//   published one, it has a language the API does not have, it is not a
//   draft, or it has not changed since it was made here;
// - "saved": the account has the draft as it is stored here;
// - "pending": the account lacks some of its changes;
// - "offline": the API did not answer; the account gets the changes later;
// - "failed": the API refused them;
// - "conflict": another device changed the account's copy, and this
//   browser has changes of its own.
export type AccountSyncState =
  "off" | "saved" | "pending" | "offline" | "failed" | "conflict";

// Why the account keeps the copy of a draft deleted here.
export type KeptCopyReason =
  | "signed-out" // no session to delete it with
  | "forbidden" // the copy is not this account's
  | "not-draft" // it has answers, or its status changed meanwhile
  | "refused"; // the API did not delete it for another reason

// The published quiz a draft read from the API would replace, and what the
// session does on the way: become its owner first when it has none, and
// publish the new version at once when the session may (a reviewer).
export interface VersionTarget {
  surveyId: string;
  needsOwner: boolean;
  publishes: boolean;
}

export type NewVersionResult =
  | {
      ok: true;
      revision: number;
      surveyId: string; // the new version
      status: PublicationStatus; // "approved" when published at once
    }
  | {
      ok: false;
      error: DraftStoreError;
      // The step before the failure made the admin the quiz's owner, and
      // that stays.
      ownerAssigned?: true;
    };

export type DraftLoadResult =
  | { ok: true; draft: QuizDraft }
  | { ok: false; error: DraftStoreError | "unreadable" };

export interface DraftAssetRef {
  id: string;
  uri: string; // what the draft stores in `assets[].uri`
}

// Where drafts are kept. The screens use this interface only and never know
// which store is behind it: the browser's now, the API's after integration.
// Every adapter passes the same contract tests (`describeDraftStoreContract`).
export interface QuizDraftStore {
  // Newest first. The store that talks to the API then asks it for the
  // statuses of the copies, and gives the list again if one changed; without
  // the callback it does not ask.
  list(
    onStatusChange?: (summaries: DraftSummary[]) => void,
  ): Promise<DraftSummary[]>;
  load(id: string): Promise<DraftLoadResult>;
  create(draft: QuizDraft): Promise<DraftStoreResult>;
  // Creates a draft that continues a survey of the account its owner can
  // still edit (a new version of a published quiz): a send updates that
  // survey. Only the store that talks to the API has it.
  createLinked?(draft: QuizDraft, surveyId: string): Promise<DraftStoreResult>;
  // The copy of a sent draft on the API, as this browser last knew it;
  // nothing for a draft never sent. Only the store that talks to the API has
  // it.
  readPublication?(id: string): Promise<DraftSummary["publication"]>;
  // The published quiz a draft read from the API can replace as its new
  // version, for this session; nothing when it cannot. Only the store that
  // talks to the API has it.
  readVersionTarget?(id: string): Promise<VersionTarget | undefined>;
  // Replaces that quiz with the draft as its new version, with the reason
  // the API records; the draft then waits for review, or is published.
  publishNewVersion?(
    id: string,
    expectedRevision: number,
    reason: string,
  ): Promise<NewVersionResult>;
  save(draft: QuizDraft, expectedRevision: number): Promise<DraftStoreResult>;
  // Brings the account's copy of a draft to the draft as stored here: made
  // on the first call for a draft, updated in place after. Never throws.
  // Only the store that talks to the API has it.
  syncToAccount?(id: string): Promise<AccountSyncState>;
  // Where the account's copy stands, as far as this browser knows without
  // asking the API: "saved", "pending" or "off".
  readAccountSync?(id: string): Promise<AccountSyncState>;
  // Stores the account's version of the draft's copy in place of the draft
  // when another device changed the copy - only while this browser has no
  // changes the account lacks, unless `isForced` (after a conflict, when
  // the author chose the account's version). The draft as stored then, or
  // nothing when there was nothing newer or it could not be read.
  pullFromAccount?(
    id: string,
    isForced?: boolean,
  ): Promise<QuizDraft | undefined>;
  // Removes the draft's assets too, and the copy the account keeps of it.
  // Answers why the account still has that copy, or nothing when it has
  // none; rejects, with the draft kept, when the browser or the account
  // could not be asked.
  remove(id: string): Promise<KeptCopyReason | undefined>;
  requestReview(
    id: string,
    expectedRevision: number,
  ): Promise<DraftStoreResult>;
  withdraw(id: string, expectedRevision: number): Promise<DraftStoreResult>;
  putAsset(draftId: string, file: Blob): Promise<DraftAssetRef>;
  getAsset(assetId: string): Promise<Blob | undefined>;
  // Called after every successful write of a draft - in this tab, and in
  // other tabs when the store reaches them - so an open editor learns that
  // its copy is no longer the stored one. Returns the unsubscribe function.
  subscribe(listener: DraftChangeListener): () => void;
}

export type DraftChangeListener = (change: {
  id: string;
  revision?: number; // absent when the draft was removed
}) => void;

// A draft with changes that were not saved when the page was left.
export interface UnsavedEdit {
  draft: QuizDraft;
  revision: number; // of the stored draft the changes were made on
  accountId?: string; // absent when nobody was signed in
  // The version whose save was still on its way: if it was stored after all,
  // the changes follow it.
  savingFingerprint?: string;
}
