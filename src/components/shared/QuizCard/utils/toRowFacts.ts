import type { QuizCatalogueFact } from "@/types/quiz-catalogue";

// A phone row has room for two facts: the questions and the time. The takers
// stay only when without them fewer than two facts would be left.
export const toRowFacts = (facts: QuizCatalogueFact[]): QuizCatalogueFact[] => {
  const withoutTakers = facts.filter(({ key }) => key !== "takers");

  return withoutTakers.length >= 2 ? withoutTakers : facts;
};
