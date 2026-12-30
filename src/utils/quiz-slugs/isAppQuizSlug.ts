import { LEGACY_QUIZ_REDIRECTS } from "@/constants/redirects";

// Whether a slug is, in any letter case, one the redirects of the legacy app
// lead to.
export const isAppQuizSlug = (slug: string): boolean =>
  LEGACY_QUIZ_REDIRECTS.some((quiz) => quiz.slug === slug.toLowerCase());
