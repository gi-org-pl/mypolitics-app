import type { QuizCardFact } from "../QuizCard.types";

// A phone row has room for two facts: the questions and the time. The takers
// stay only when without them fewer than two facts would be left.
export const toRowFacts = (facts: QuizCardFact[]): QuizCardFact[] => {
  const withoutTakers = facts.filter(({ key }) => key !== "takers");

  return withoutTakers.length >= 2 ? withoutTakers : facts;
};
