import {
  QUIZ_SLUG_MAX_LENGTH,
  QUIZ_SLUG_PATTERN,
  RESERVED_QUIZ_SLUGS,
} from "@/constants/quiz-slugs";

import { isQuizIdShaped } from "./isQuizIdShaped";

// Whether an address segment can name a quiz in the API: shaped like an
// identifier, or a slug by the API's rules in any letter case (the API
// compares slugs in lower case) that is not a word of the API's own survey
// addresses. Anything else - `all`, `review-queue`, `..`, a space - would
// reach another endpoint or none, so it is never asked for.
export const isQuizAddress = (text: string): boolean => {
  if (isQuizIdShaped(text)) return true;

  const slug = text.toLowerCase();

  return (
    slug.length <= QUIZ_SLUG_MAX_LENGTH &&
    QUIZ_SLUG_PATTERN.test(slug) &&
    !RESERVED_QUIZ_SLUGS.includes(slug)
  );
};
