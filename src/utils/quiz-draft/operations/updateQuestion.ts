import type { QuestionDraft, QuizDraft } from "@/types/quiz-draft";

// The draft with one question changed; unchanged when there is no such question.
export const updateQuestion = (
  draft: QuizDraft,
  questionId: string,
  change: (question: QuestionDraft) => QuestionDraft,
): QuizDraft => ({
  ...draft,
  questions: draft.questions.map((question) =>
    question.id === questionId ? change(question) : question,
  ),
});
