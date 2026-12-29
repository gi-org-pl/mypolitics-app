import { QUIZ_CARD_FACTS } from "@/constants/quiz-card-facts";

// How many times a quiz was solved in all: what the API counts and what was
// solved on the old site (`QUIZ_CARD_FACTS`). Nothing when neither is known.
export const getTotalTakers = (
  slug: string,
  countedByApi?: number,
): number | undefined => {
  const earlierTakers = Object.hasOwn(QUIZ_CARD_FACTS, slug)
    ? QUIZ_CARD_FACTS[slug].earlierTakers
    : undefined;

  if (earlierTakers === undefined) return countedByApi;

  return earlierTakers + (countedByApi ?? 0);
};
