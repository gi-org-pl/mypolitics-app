import type { QuizDraft } from "@/types/quiz-draft";
import { withPositions } from "@/utils/array/withPositions";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

// A copy of a question right after it, with new ids for it and its answers.
// Its texts, settings, category and effects are copied.
export const duplicateQuestion = (
  draft: QuizDraft,
  questionId: string,
  createId: () => string = createDraftId,
): QuizDraft => {
  const index = draft.questions.findIndex(({ id }) => id === questionId);

  if (index === -1) {
    return draft;
  }

  const source = draft.questions[index];
  const copy = {
    ...source,
    id: createId(),
    answers: source.answers.map((answer) => ({ ...answer, id: createId() })),
  };
  const questions = [...draft.questions];

  questions.splice(index + 1, 0, copy);

  return { ...draft, questions: withPositions(questions) };
};
