import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFinderQuestion } from "@/types/quiz-finder";

import { getQuizFinderMatch } from "./getQuizFinderMatch";

// How well a quiz fits the answers given: for every question answered, the
// question's weight times how well the quiz meets the chosen answer. An
// answer that asks nothing, or one the question does not have, adds nothing.
export const getQuizFinderScore = (
  quiz: QuizCatalogueEntry,
  questions: readonly QuizFinderQuestion[],
  answerIds: readonly string[],
): number =>
  questions.reduce((score, question, index) => {
    const criterion = question.answers.find(
      ({ id }) => id === answerIds[index],
    )?.criterion;

    return criterion === undefined
      ? score
      : score + question.weight * getQuizFinderMatch(quiz, criterion);
  }, 0);
