import type { DraftStoreError } from "@/types/draft-store";
import type { QuizDraft, QuizDraftReadError } from "@/types/quiz-draft";

// A draft as a file: the document, plus every image it uses as a data URI,
// keyed by asset id, so the file is complete on its own.
export type DraftFile = QuizDraft & { embeddedAssets?: Record<string, string> };

// Reading the file failed, or storing it did (a `conflict` when the draft
// being replaced was saved in another tab in the meantime).
export type DraftImportError =
  | "not-json"
  | QuizDraftReadError
  | DraftStoreError;

export type DraftImportResult =
  | { ok: true; draft: QuizDraft }
  | { ok: false; error: DraftImportError; version?: number };

export interface DraftImportOptions {
  replace?: { id: string; expectedRevision: number }; // keep this draft's id, continue its revision
  fileName?: string; // recorded as the draft's source
  now?: () => Date;
}
