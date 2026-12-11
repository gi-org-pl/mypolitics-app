import { MOCKED_QUIZ_PROJECT_IDS } from "@/constants/survey";
import { hasQuizLanding } from "@/utils/survey/hasQuizLanding";

// Whether a slug is the address of one of the app's own quizzes: a quiz with
// a project the app knows, a quiz of the home page or one of the temporary
// quiz data. The app opens those before it asks the API for a slug, so a
// community quiz could never be reached at such an address.
export const isAppQuizSlug = (slug: string): boolean =>
  hasQuizLanding(slug) ||
  Object.hasOwn(MOCKED_QUIZ_PROJECT_IDS, slug.toLowerCase());
