import type { QuizDraft } from "@/types/quiz-draft";
import { withPositions } from "@/utils/array/withPositions";
import { updateQuestion } from "./updateQuestion";

// Moves an answer of a question to `toIndex`, clamped to its answers.
export const moveAnswer = (
  draft: QuizDraft,
  questionId: string,
  answerId: string,
  toIndex: number,
): QuizDraft =>
  updateQuestion(draft, questionId, (question) => {
    const answers = [...question.answers];
    const from = answers.findIndex(({ id }) => id === answerId);

    if (from === -1) {
      return question;
    }

    const [answer] = answers.splice(from, 1);

    answers.splice(Math.max(0, Math.min(toIndex, answers.length)), 0, answer);

    return { ...question, answers: withPositions(answers) };
  });
