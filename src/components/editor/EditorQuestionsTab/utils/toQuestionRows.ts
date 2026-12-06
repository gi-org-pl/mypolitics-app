import type { QuestionCardQuestion } from "@/components/editor/QuestionCard/QuestionCard.types";
import type { QuizDraft } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// The questions of the draft in their order, as their cards show them, in
// the language the editor edits.
export const toQuestionRows = (draft: QuizDraft): QuestionCardQuestion[] => {
  const lang = draft.languages.default;

  return draft.questions.map((question, index) => ({
    id: question.id,
    number: index + 1,
    text: readCopy(question.copies, "text", lang, lang) ?? "",
    explanation: readCopy(question.copies, "explanation", lang, lang) ?? "",
    categoryId: question.categoryId,
    answerCount: question.answers.length,
  }));
};
