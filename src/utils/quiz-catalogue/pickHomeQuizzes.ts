import { HERO_ADDRESS_FORMER_QUIZ } from "@/constants/redirects";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import { getHeroQuiz } from "./getHeroQuiz";
import { getQuizzesWithSpecialTag } from "./getQuizzesWithSpecialTag";
import { sortQuizzes } from "./sortQuizzes";
import { splitFeaturedQuiz } from "./splitFeaturedQuiz";
import { splitHighlightedQuizzes } from "./splitHighlightedQuizzes";

// The quizzes of the home page by the place their tags give them, the most
// popular first in each: the one of the hero - the identity quiz when none
// is tagged for it - those put forward under it, and the list, which leaves
// out the ones above so that each quiz is on the page once. `listing` is
// every quiz of the lists, which a search and the finder look through.
export const pickHomeQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
): {
  hero?: QuizCatalogueEntry;
  highlighted: QuizCatalogueEntry[];
  others: QuizCatalogueEntry[];
  listing: QuizCatalogueEntry[];
} => {
  const popular = sortQuizzes(quizzes, "popular");
  const heroSlug = getHeroQuiz(popular)?.slug ?? HERO_ADDRESS_FORMER_QUIZ;
  const { featured: hero, others: notInHero } = splitFeaturedQuiz(
    popular,
    heroSlug,
  );
  const { highlighted, others } = splitHighlightedQuizzes(
    notInHero,
    getQuizzesWithSpecialTag(popular, "featured"),
  );

  return {
    hero,
    highlighted,
    others: getQuizzesWithSpecialTag(others, "listing"),
    listing: getQuizzesWithSpecialTag(popular, "listing"),
  };
};
