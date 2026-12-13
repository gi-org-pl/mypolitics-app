import { QUIZ_FINDER_ANY_ANSWER } from "@/constants/quiz-finder";
import type { QuizFinderAnswer, QuizFinderQuestion } from "@/types/quiz-finder";

// The answer of a question that was chosen, or the one that asks nothing
// when the id is none of its answers.
export const getChosenAnswer = (
  question: QuizFinderQuestion,
  answerId: string | undefined,
): QuizFinderAnswer =>
  question.answers.find(({ id }) => id === answerId) ?? QUIZ_FINDER_ANY_ANSWER;
