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
  | "in-use"; // the API still uses an orientation or a category the draft removed

export type DraftStoreResult =
  | { ok: true; revision: number }
  | { ok: false; error: DraftStoreError; revision?: number }; // the stored revision on a conflict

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
  list(): Promise<DraftSummary[]>; // newest first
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
  save(draft: QuizDraft, expectedRevision: number): Promise<DraftStoreResult>;
  remove(id: string): Promise<void>; // removes the draft's assets too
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
