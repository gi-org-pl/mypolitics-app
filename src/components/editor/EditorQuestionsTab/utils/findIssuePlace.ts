import type { QuizDraft, QuizDraftIssue } from "@/types/quiz-draft";

import type { QuestionIssuePlace } from "../EditorQuestionsTab.types";

// The card an item of "Do uzupełnienia" of Pytania points at, and the
// sub-tab that shows it: an answer without text is on Odpowiedzi of its
// question, a question without answers too, a question no answer of which
// counts on Dopasowanie; the question's text is in every sub-tab. None for
// an item of another tab or of no question.
export const findIssuePlace = (
  draft: QuizDraft,
  { tab, code, entityId }: QuizDraftIssue,
): QuestionIssuePlace | null => {
  if (tab !== "questions" || entityId === undefined) return null;

  const question = draft.questions.find(
    ({ id, answers }) =>
      id === entityId || answers.some((answer) => answer.id === entityId),
  );

  if (!question) return null;
  if (question.id !== entityId || code === "question.answers") {
    return { questionId: question.id, tab: "answers" };
  }
  if (code === "question.unmatched") {
    return { questionId: question.id, tab: "matching" };
  }

  return { questionId: question.id };
};
