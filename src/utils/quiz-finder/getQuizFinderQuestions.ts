import { QUIZ_FINDER_ANY_ANSWER } from "@/constants/quiz-finder";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFinderQuestion } from "@/types/quiz-finder";

import { getQuizFinderMatch } from "./getQuizFinderMatch";

// The questions of the finder as a catalogue can answer them: an answer that
// no quiz meets in full is left out, and every question ends with the answer
// that asks nothing. A question with fewer than two answers left would choose
// nothing and is not asked.
export const getQuizFinderQuestions = (
  questions: readonly QuizFinderQuestion[],
  catalogue: readonly QuizCatalogueEntry[],
): QuizFinderQuestion[] =>
  questions
    .map((question) => ({
      ...question,
      answers: question.answers.filter(
        ({ criterion }) =>
          criterion === undefined ||
          catalogue.some((quiz) => getQuizFinderMatch(quiz, criterion) === 1),
      ),
    }))
    .filter(({ answers }) => answers.length >= 2)
    .map((question) => ({
      ...question,
      answers: [...question.answers, QUIZ_FINDER_ANY_ANSWER],
    }));
