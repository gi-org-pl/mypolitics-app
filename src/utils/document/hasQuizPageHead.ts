import { findQuizSlug } from "@/utils/survey/findQuizSlug";

// Whether the page of a quiz gets its title from its `meta`
// (`getQuizPageMeta`): a quiz with a page head of its own. Any other quiz is
// named by the page once the browser has read it.
export const hasQuizPageHead = (slug: string | undefined): boolean =>
  findQuizSlug(slug) !== undefined;
