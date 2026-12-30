import type { AvatarConfig } from "@/types/avatar";
import type {
  AccountSyncState,
  DraftReviewProblem,
  DraftStoreError,
  NewVersionResult,
  QuizDraftStore,
} from "@/types/draft-store";
import type { Orientation } from "@/types/orientation";
import type { QuizDraft } from "@/types/quiz-draft";

// Where the open draft stands against the store: "Szkic · zapisano",
// "Zapisywanie…", changes not saved yet, a save that failed (retry, export),
// or a conflict - another tab saved the draft first, or another device
// changed the account's copy (reload, or export first).
export type DraftSaveStatus =
  | "saved"
  | "unsaved"
  | "saving"
  | "failed"
  | "conflict";

export type DraftOperation = (draft: QuizDraft) => QuizDraft;

// The last replacement of the draft's content with a file's: the other of the
// two contents, to swap back to.
export interface DraftReplacement {
  fileName: string;
  other: QuizDraft;
  isUndone: boolean; // the draft has the content from before the file
}

export interface ContentReplacement {
  replacement?: DraftReplacement; // none before the first, or once the editor was closed
  replaceContent: (content: QuizDraft, fileName: string) => void; // the draft keeps its own id, status and source
  swapContent: () => void;
}

export type AutosavedDraft = Omit<EditorDraftValue, keyof ContentReplacement>;

export interface EditorDraftValue extends ContentReplacement {
  draft: QuizDraft; // the version in memory, unsaved edits included
  status: DraftSaveStatus;
  error?: DraftStoreError; // why the last save failed
  accountStatus: AccountSyncState; // where the account's copy stands
  retryAccount: () => void; // saves to the account again after a refusal
  reviewProblems: DraftReviewProblem[]; // what the API found missing at the last send, until the next
  apply: (operation: DraftOperation) => void; // an operation of `utils/quiz-draft/operations`
  saveNow: () => Promise<boolean>; // saves at once; true when the stored draft is the one in memory
  reload: () => Promise<boolean>; // replaces the draft in memory with the stored one, or the account's after a conflict with it; false when it could not be read
  // Send the draft for review or withdraw it: the pending save first, then
  // the status at that revision; false when the save or the change failed.
  requestReview: () => Promise<boolean>;
  withdraw: () => Promise<boolean>;
  // Replaces the published quiz the draft was read from with it, as its new
  // version: the pending save first; the result says where it went.
  publishNewVersion: (reason: string) => Promise<NewVersionResult>;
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

// What an orientation is drawn with, as its form chooses it: a drawing of
// the avatar system (a figure or a silhouette), an icon of the app's set, a
// party logo of the asset library, or what it came with and the form does
// not build - its own image or emoji.
export type OrientationLook = "avatar" | "icon" | "party" | "own";

// What an orientation came with and the form keeps as it is: its image (the
// address it was given) or its emoji.
export type OrientationOwnLook =
  | { kind: "image"; address: string }
  | { kind: "emoji"; emoji: string };

// An orientation's look as the app's components draw it: its avatar, or
// else its image on the disc of its colour.
export type OrientationDrawnLook = Pick<Orientation, "avatar" | "imageUrl">;

// What the orientation form edits, in the language the editor edits. The
// colour is a palette id, or the colour an imported orientation came with;
// the website is empty when there is none. The look says which of the
// avatar, the icon, the party logo and the own look the orientation is
// drawn with; the others are kept while the form is open, so going back to
// one restores it.
// The avatar is the drawing the form builds; an empty symbol is one not
// chosen yet, which follows the name (the best match for it), and so does an
// empty icon.
export interface OrientationFormValues {
  name: string;
  kind: string;
  color: string | number;
  description: string; // "Krótki opis"
  fullDescription: string; // "Długi opis"
  website: string;
  look: OrientationLook;
  avatar: AvatarConfig;
  icon: string; // the id of an icon of the set; empty: the best match for the name
  party: string; // the address of a party logo of the asset library; empty: none chosen yet
  own?: OrientationOwnLook; // none when it came with neither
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
