import type { AdminQuizListRow, AdminQuizSort } from "@/types/admin-quizzes";

type Compare = (first: AdminQuizListRow, second: AdminQuizListRow) => number;

const newest: Compare = (first, second) =>
  Date.parse(second.front.createdAt) - Date.parse(first.front.createdAt);

// The rows in the chosen order. Quizzes solved as many times, or titled the
// same, stand newest first; those whose solves are not known stand last.
export const sortAdminQuizRows = (
  rows: readonly AdminQuizListRow[],
  sort: AdminQuizSort,
  locale: string,
): AdminQuizListRow[] => {
  const byTitle: Compare = (first, second) =>
    first.front.title.localeCompare(second.front.title, locale);
  const compare: Record<AdminQuizSort, Compare> = {
    newest,
    oldest: (first, second) => newest(second, first),
    "most-solved": (first, second) =>
      (second.project.takers ?? -1) - (first.project.takers ?? -1),
    "least-solved": (first, second) =>
      (first.project.takers ?? Number.MAX_SAFE_INTEGER) -
      (second.project.takers ?? Number.MAX_SAFE_INTEGER),
    title: byTitle,
    "title-desc": (first, second) => byTitle(second, first),
  };

  return [...rows].sort(
    (first, second) => compare[sort](first, second) || newest(first, second),
  );
};
