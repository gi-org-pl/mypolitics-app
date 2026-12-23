import type { DraftStoreError, QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

// Stores a new draft that `build` makes, putting its images in the store
// under `id` on the way. When an image or the draft is refused, the images
// already put are removed: no draft names them, so nothing else would.
export const createDraftWithAssets = async (
  store: Pick<QuizDraftStore, "create" | "remove">,
  id: string,
  build: () => Promise<QuizDraft>,
): Promise<
  { ok: true; draft: QuizDraft } | { ok: false; error: DraftStoreError }
> => {
  const discard = () => store.remove(id).catch(() => undefined);
  const draft = await build().catch(async (error: unknown) => {
    await discard();

    throw error;
  });
  const created = await store.create(draft);

  if (created.ok) return { ok: true, draft };

  // A conflict is a draft already stored under this id: it keeps its images.
  if (created.error !== "conflict") await discard();

  return { ok: false, error: created.error };
};
