import {
  MAX_UNSAVED_EDIT_LENGTH,
  UNSAVED_EDIT_STORAGE_KEY_PREFIX,
} from "@/constants/draft-store";
import type { UnsavedEdit } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

import { dropUnsavedEdit } from "./dropUnsavedEdit";
import { toDraftFingerprint } from "./toDraftFingerprint";

// Keeps an edit that is not saved while the page is being left, in place of
// the draft's earlier one. `saving` is the version whose save is on its way.
// An edit too long, or one a full or blocked storage refuses, is not kept,
// and the earlier one, by then out of date, goes too.
export const keepUnsavedEdit = (
  edit: Omit<UnsavedEdit, "savingFingerprint">,
  saving?: QuizDraft,
): void => {
  const { draft } = edit;
  const text = JSON.stringify({
    ...edit,
    ...(saving &&
      saving !== draft && { savingFingerprint: toDraftFingerprint(saving) }),
  } satisfies UnsavedEdit);

  dropUnsavedEdit(draft.id);

  if (text.length > MAX_UNSAVED_EDIT_LENGTH) return;

  getSafeLocalStorage()?.setItem(
    `${UNSAVED_EDIT_STORAGE_KEY_PREFIX}${draft.id}`,
    text,
  );
};
