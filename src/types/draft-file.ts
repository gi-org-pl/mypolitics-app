import type { DraftStoreError } from "@/types/draft-store";
import type { QuizDraft, QuizDraftReadError } from "@/types/quiz-draft";

// A draft as a file: the document, plus every image it uses as a data URI,
// keyed by asset id, so the file is complete on its own.
export type DraftFile = QuizDraft & { embeddedAssets?: Record<string, string> };

export type DraftFileError = "not-json" | QuizDraftReadError;

// A draft file read and checked, with nothing of it stored yet.
export interface ReadDraftFile {
  draft: QuizDraft;
  images: ReadonlyMap<string, Blob>; // the embedded ones, by asset id
}

export type DraftFileResult =
  | ({ ok: true } & ReadDraftFile)
  | { ok: false; error: DraftFileError; version?: number };

// Reading the file failed, or storing it did.
export type DraftImportError = DraftFileError | DraftStoreError;

export type DraftImportResult =
  | { ok: true; draft: QuizDraft }
  | { ok: false; error: DraftImportError; version?: number };

export interface DraftImportOptions {
  fileName?: string; // recorded as the draft's source
  now?: () => Date;
}
