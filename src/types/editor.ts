import type { AvatarConfig } from "@/types/avatar";
import type { DraftStoreError, QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

// Where the open draft stands against the store: "Szkic · zapisano",
// "Zapisywanie…", changes not saved yet, a save that failed (retry, export),
// or a conflict - another tab saved the draft first (reload, or export first).
export type DraftSaveStatus =
  | "saved"
  | "unsaved"
  | "saving"
  | "failed"
  | "conflict";

export type DraftOperation = (draft: QuizDraft) => QuizDraft;

export interface EditorDraftValue {
  draft: QuizDraft; // the version in memory, unsaved edits included
  status: DraftSaveStatus;
  error?: DraftStoreError; // why the last save failed
  apply: (operation: DraftOperation) => void; // an operation of `utils/quiz-draft/operations`
  saveNow: () => Promise<boolean>; // saves at once; true when the stored draft is the one in memory
  reload: () => Promise<void>; // replaces the draft in memory with the stored one
  // Send the draft for review or withdraw it: the pending save first, then
  // the status at that revision; false when the save or the change failed.
  requestReview: () => Promise<boolean>;
  withdraw: () => Promise<boolean>;
  store: QuizDraftStore;
}

// Where the editor's page stands with reading its draft.
export type DraftLoadState =
  | { status: "loading" }
  | { status: "ready"; draft: QuizDraft }
  | { status: "not-found" } // no draft with this id in the store
  | { status: "unreadable" }; // stored, but not readable by this app

// A category of the quiz as a category menu offers it.
export interface CategoryOption {
  id: string;
  name: string; // in the language the editor edits
}

// What the orientation form edits, in the language the editor edits. The
// colour is a palette id, or the colour an imported orientation came with;
// the website is empty when there is none. The avatar is the drawing the
// form builds; an empty symbol is one not chosen yet, which follows the name
// (the best match for it).
export interface OrientationFormValues {
  name: string;
  kind: string;
  color: string | number;
  description: string; // "Krótki opis"
  fullDescription: string; // "Długi opis"
  website: string;
  avatar: AvatarConfig;
}

// Where an orientation is used, as deleting it says: the questions and the
// answers it is an effect of, and the names of the axes and the result
// modules that hold it.
export interface OrientationUses {
  questions: number;
  answers: number;
  axes: readonly string[];
  modules: readonly string[];
}
