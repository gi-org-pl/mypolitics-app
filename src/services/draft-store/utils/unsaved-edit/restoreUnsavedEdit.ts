import type {
  DraftLoadResult,
  QuizDraftStore,
  UnsavedEdit,
} from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

import { dropUnsavedEdit } from "./dropUnsavedEdit";
import { readUnsavedEdit } from "./readUnsavedEdit";
import { toDraftFingerprint } from "./toDraftFingerprint";

// Whether the stored draft is the one the edit was made on, or the version
// whose save was on its way then.
const isMadeOn = (edit: UnsavedEdit, stored: QuizDraft) =>
  stored.revision === edit.revision ||
  (stored.revision === edit.revision + 1 &&
    edit.savingFingerprint === toDraftFingerprint(stored));

// Saves the edit kept when the page was left, and answers with the draft as
// it is then. It is saved like any edit, at the revision it was made on, so
// it never replaces a draft saved since and never brings back one removed:
// such an edit is dropped. The edit of another account stays where it is, and
// so does one the browser would not save. Somebody signed out is not another
// account: a session also ends, or cannot be asked about, on its own.
export const restoreUnsavedEdit = async (
  store: QuizDraftStore,
  draftId: string,
  loaded: DraftLoadResult,
  accountId: string | undefined,
): Promise<DraftLoadResult> => {
  const edit = readUnsavedEdit(draftId);

  if (!edit) return loaded;
  if (!loaded.ok) {
    if (loaded.error === "not-found") dropUnsavedEdit(draftId);

    return loaded;
  }
  if (loaded.draft.status !== "draft" || !isMadeOn(edit, loaded.draft)) {
    dropUnsavedEdit(draftId);

    return loaded;
  }
  if (accountId && edit.accountId && accountId !== edit.accountId)
    return loaded;

  const saved = await store.save(edit.draft, loaded.draft.revision);

  if (!saved.ok && saved.error === "storage") return loaded;

  dropUnsavedEdit(draftId);

  return store.load(draftId);
};
