import { z } from "zod";

import { UNSAVED_EDIT_STORAGE_KEY_PREFIX } from "@/constants/draft-store";
import type { UnsavedEdit } from "@/types/draft-store";
import { migrateQuizDraft } from "@/utils/quiz-draft/migrations/migrateQuizDraft";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";

const unsavedEditSchema = z.object({
  draft: z.unknown(),
  revision: z.number(),
  accountId: z.string().optional(),
  savingFingerprint: z.string().optional(),
});

// The edit of a draft kept when the page was left, or nothing when there is
// none or this app cannot read it.
export const readUnsavedEdit = (draftId: string): UnsavedEdit | undefined => {
  const storage = getSafeLocalStorage();
  const stored = unsavedEditSchema.safeParse(
    storage &&
      toJsonStorage<unknown>(storage).getItem(
        `${UNSAVED_EDIT_STORAGE_KEY_PREFIX}${draftId}`,
      ),
  );

  if (!stored.success) return undefined;

  const read = migrateQuizDraft(stored.data.draft);

  return read.ok && read.draft.id === draftId
    ? { ...stored.data, draft: read.draft }
    : undefined;
};
