import { LEGACY_QUIZ_TAKERS } from "@/constants/legacy-quiz-takers";

// How many times a quiz was filled in all: what the API counts and what the
// old site counted (`LEGACY_QUIZ_TAKERS`). Nothing when neither is known.
export const getTotalTakers = (
  slug: string,
  countedByApi?: number,
): number | undefined =>
  Object.hasOwn(LEGACY_QUIZ_TAKERS, slug)
    ? LEGACY_QUIZ_TAKERS[slug] + (countedByApi ?? 0)
    : countedByApi;
