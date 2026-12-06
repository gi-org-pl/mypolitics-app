import type { InsightQuestion } from "@/types/comparison";
import type { SurveyPossibleAnswer } from "@/types/survey";

// The answers of a question of a card by person, in the order of the
// people: each answer goes to everyone who chose it. Someone who chose
// nothing has none.
export const toPersonAnswers = (
  { answers }: InsightQuestion,
  count: number,
): SurveyPossibleAnswer[][] =>
  Array.from({ length: count }, (_, person) =>
    answers.flatMap(({ answer, people }) =>
      people.includes(person) ? [answer] : [],
    ),
  );
