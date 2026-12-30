import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import { getHeroQuiz } from "./getHeroQuiz";
import { getQuizzesWithSpecialTag } from "./getQuizzesWithSpecialTag";
import { sortQuizzes } from "./sortQuizzes";
import { splitFeaturedQuiz } from "./splitFeaturedQuiz";
import { splitHighlightedQuizzes } from "./splitHighlightedQuizzes";

// The quizzes of the home page by the place their tags give them: the one of
// the hero and those put forward under it, the most popular first, and the
// list in the recommended order, which leaves out the ones above so that each
// quiz is on the page once. A place no quiz is tagged for is empty. `listing`
// is every quiz of the lists, which a search and the filters look through.
export const pickHomeQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
): {
  hero?: QuizCatalogueEntry;
  highlighted: QuizCatalogueEntry[];
  others: QuizCatalogueEntry[];
  listing: QuizCatalogueEntry[];
} => {
  const popular = sortQuizzes(quizzes, "popular");
  const recommended = sortQuizzes(quizzes, "recommended");
  const { featured: hero, others: notInHero } = splitFeaturedQuiz(
    recommended,
    getHeroQuiz(popular)?.slug,
  );
  const { highlighted, others } = splitHighlightedQuizzes(
    notInHero,
    getQuizzesWithSpecialTag(popular, "featured"),
  );

  return {
    hero,
    highlighted,
    others: getQuizzesWithSpecialTag(others, "listing"),
    listing: getQuizzesWithSpecialTag(recommended, "listing"),
  };
};
