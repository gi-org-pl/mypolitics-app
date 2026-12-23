import { PATHS } from "@/constants/paths";
import {
  MAX_QUIZ_SLUGS,
  QUIZ_SLUG_MAX_LENGTH,
  QUIZ_SLUG_PATTERN,
  RESERVED_QUIZ_SLUGS,
} from "@/constants/quiz-slugs";
import type { QuizSlugProblem } from "@/types/quiz-slugs";
import { getLegacyRedirect } from "@/utils/redirects/getLegacyRedirect";

import { isAppQuizSlug } from "./isAppQuizSlug";
import { isQuizIdShaped } from "./isQuizIdShaped";

// What keeps a slug from being added to the slugs a quiz has: the API's
// rules (`src/constants/quiz-slugs.ts`), one of the app's own quiz addresses,
// a slug the quiz has already, or the limit of slugs reached. Nothing when it
// can be added. The slug is checked as given: the field lower-cases and
// trims it first.
export const getQuizSlugProblem = (
  slug: string,
  slugs: readonly string[],
): QuizSlugProblem | undefined => {
  if (slug === "") return "empty";
  if (slug.length > QUIZ_SLUG_MAX_LENGTH) return "too-long";
  if (!QUIZ_SLUG_PATTERN.test(slug)) return "format";
  // A quiz at an address that redirects would never open.
  if (getLegacyRedirect(PATHS.quiz(slug)) !== undefined) return "reserved";
  if (RESERVED_QUIZ_SLUGS.includes(slug) || isQuizIdShaped(slug))
    return "reserved";
  if (isAppQuizSlug(slug)) return "app";
  if (slugs.includes(slug)) return "duplicate";
  if (slugs.length >= MAX_QUIZ_SLUGS) return "limit";

  return undefined;
};
