import type { AdminQuizFilters } from "@/types/admin-quizzes";

// How many options of the menus are chosen; the search, the tab and the
// order have controls of their own.
export const countActiveAdminQuizFilters = ({
  topics,
  specialTags,
  types,
  gaps,
}: Pick<
  AdminQuizFilters,
  "topics" | "specialTags" | "types" | "gaps"
>): number => topics.length + specialTags.length + types.length + gaps.length;
