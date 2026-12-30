import { LEGACY_QUIZ_REDIRECTS } from "@/constants/redirects";
import { getProjectId } from "@/utils/survey/getProjectId";

// Whether a slug is, in any letter case, the address of a quiz the app knows
// without asking the API: a quiz with a project of its own or a quiz of the
// legacy app, which the redirects lead to.
export const isAppQuizSlug = (slug: string): boolean =>
  getProjectId(slug) !== undefined ||
  LEGACY_QUIZ_REDIRECTS.some((quiz) => quiz.slug === slug.toLowerCase());
