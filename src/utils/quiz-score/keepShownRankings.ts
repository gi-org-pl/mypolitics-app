import type { QuizListEntry } from "@/types/quiz-catalogue";

// A list read anew for a page that already shows one: a quiz on the page keeps
// what it was placed by, so that the cards do not change places while a person
// looks at them. A quiz that was not there comes with its own.
export const keepShownRankings = (
  quizzes: QuizListEntry[],
  shown: readonly QuizListEntry[] | undefined,
): QuizListEntry[] => {
  if (!shown) return quizzes;

  const rankings = new Map(
    shown.map(({ surveyId, ranking }) => [surveyId, ranking]),
  );

  return quizzes.map((quiz) => {
    const ranking = rankings.get(quiz.surveyId);

    return ranking ? { ...quiz, ranking } : quiz;
  });
};
