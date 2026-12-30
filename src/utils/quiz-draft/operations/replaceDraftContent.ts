import type { QuizDraft } from "@/types/quiz-draft";

// The draft with everything it says taken from another one: its id, its
// revision, its status, the quiz it was read from and the note of its review
// stay its own, so it is still the same draft of the same quiz.
export const replaceDraftContent = (
  draft: QuizDraft,
  content: QuizDraft,
): QuizDraft => {
  const { source: _source, review: _review, ...rest } = content;

  return {
    ...rest,
    id: draft.id,
    revision: draft.revision,
    status: draft.status,
    ...(draft.source && { source: draft.source }),
    ...(draft.review && { review: draft.review }),
  };
};
