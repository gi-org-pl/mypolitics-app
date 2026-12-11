import { QUIZ_SLUG_MAX_LENGTH } from "@/constants/quiz-slugs";
import { toSlug } from "@/utils/text/toSlug";

// The slug the review proposes for a quiz: its title as `toSlug` writes it
// (Polish letters in ASCII, words joined by single hyphens), cut to the
// API's length at the end of the last word that fits. A word longer than
// the whole limit is cut where the limit falls.
export const toQuizSlug = (title: string): string => {
  const slug = toSlug(title);

  if (slug.length <= QUIZ_SLUG_MAX_LENGTH) return slug;

  const cut = slug.slice(0, QUIZ_SLUG_MAX_LENGTH + 1);
  const lastBreak = cut.lastIndexOf("-");

  return lastBreak > 0
    ? cut.slice(0, lastBreak)
    : slug.slice(0, QUIZ_SLUG_MAX_LENGTH);
};
