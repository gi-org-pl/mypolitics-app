import { QUIZ_PROJECT_IDS as QUIZ_PAGE_PROJECT_IDS } from "@/constants/quiz";
import { findHomeQuiz } from "@/utils/home/findHomeQuiz";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

// Whether the page of a quiz gets its title from its `meta`
// (`getQuizPageMeta`): a quiz with a page head of its own, or a quiz of the
// home page with a description. Any other quiz - one of the temporary quiz
// data that only the list of all quizzes shows, or a quiz of the community -
// is named by the page once the browser has read it.
export const hasQuizPageHead = (slug: string | undefined): boolean =>
  findQuizSlug(slug, QUIZ_PAGE_PROJECT_IDS) !== undefined ||
  findHomeQuiz(slug)?.description !== undefined;
