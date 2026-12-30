import type { DraftSummary } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// The line of "Moje quizy" for a draft saved at `updatedAt`.
export const toDraftSummary = (
  draft: QuizDraft,
  updatedAt: string,
): DraftSummary => {
  const lang = draft.languages.default;

  return {
    id: draft.id,
    title: readCopy(draft.copies, "title", lang, lang),
    status: draft.status,
    updatedAt,
    questionCount: draft.questions.length,
    orientationCount: draft.orientations.length,
    ...(draft.review?.note ? { reviewNote: draft.review.note } : {}),
    ...(draft.source?.kind === "api" && {
      source: {
        surveyId: draft.source.ref,
        importedAt: draft.source.importedAt,
      },
    }),
  };
};
