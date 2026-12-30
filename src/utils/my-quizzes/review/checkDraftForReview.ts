import type { QuizDraftStore } from "@/types/draft-store";
import type { MyQuizDraftCheck } from "@/types/my-quizzes";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

// What a draft of this browser lacks before it can be sent for review, and
// whether the author has to choose in the editor between a new quiz and a
// new version of a published one. Nothing when the draft cannot be read.
export const checkDraftForReview = async (
  store: Pick<QuizDraftStore, "load" | "readVersionTarget">,
  draftId: string,
): Promise<MyQuizDraftCheck | undefined> => {
  const loaded = await store.load(draftId).catch(() => undefined);

  if (!loaded?.ok) return undefined;

  const target =
    loaded.draft.source?.kind === "api"
      ? await store.readVersionTarget?.(draftId).catch(() => undefined)
      : undefined;

  return {
    blockingCount: validateQuizDraft(loaded.draft).filter(
      ({ blocking }) => blocking,
    ).length,
    needsChoice: target !== undefined,
  };
};
