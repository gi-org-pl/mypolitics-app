import { QUIZ_FINDER_SEPARATOR } from "@/constants/quiz-finder";
import type { QuizFinderQuestion } from "@/types/quiz-finder";

// The answers of the finder kept in the address, one per question in order,
// up to the first value that is not an answer of its question: a link
// written for questions that have changed since loses only what no longer
// fits. Nothing in the address: no answers.
export const readQuizFinderAnswers = (
  value: string | null,
  questions: readonly QuizFinderQuestion[],
): string[] => {
  const answers: string[] = [];

  for (const [index, id] of (value ?? "")
    .split(QUIZ_FINDER_SEPARATOR)
    .entries()) {
    const question = questions[index];

    if (!question?.answers.some((answer) => answer.id === id)) break;

    answers.push(id);
  }

  return answers;
};
