import { UNSAVED_EDIT_STORAGE_KEY_PREFIX } from "@/constants/draft-store";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

// Forgets the edit of a draft kept when the page was left: it is saved, or
// its draft is gone.
export const dropUnsavedEdit = (draftId: string): void =>
  getSafeLocalStorage()?.removeItem(
    `${UNSAVED_EDIT_STORAGE_KEY_PREFIX}${draftId}`,
  );
