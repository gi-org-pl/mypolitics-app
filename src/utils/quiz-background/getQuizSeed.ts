import { QUIZ_SEEDS } from "@/constants/quiz-background";

// The text the drawn things of a quiz are seeded with: its slug, or the seed
// kept for it from before its address changed.
export const getQuizSeed = (slug: string): string =>
  Object.hasOwn(QUIZ_SEEDS, slug) ? QUIZ_SEEDS[slug] : slug;
