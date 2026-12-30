import { ADMIN_QUIZZES_PER_PAGE } from "@/constants/admin-quizzes";
import type {
  AdminQuizFilters,
  AdminQuizListing,
  AdminQuizProject,
} from "@/types/admin-quizzes";

import { countAdminQuizzes } from "./countAdminQuizzes";
import { listAdminQuizRows } from "./listAdminQuizRows";
import { sortAdminQuizRows } from "./sortAdminQuizRows";

// The page of the list the filters ask for, with the counts of the whole
// list; a page past the last one is the last.
export const toAdminQuizListing = (
  projects: readonly AdminQuizProject[],
  filters: AdminQuizFilters,
  locale: string,
): AdminQuizListing => {
  const rows = sortAdminQuizRows(
    listAdminQuizRows(projects, filters),
    filters.sort,
    locale,
  );
  const totalPages = Math.max(
    1,
    Math.ceil(rows.length / ADMIN_QUIZZES_PER_PAGE),
  );
  const page = Math.min(filters.page, totalPages);

  return {
    rows: rows.slice(
      (page - 1) * ADMIN_QUIZZES_PER_PAGE,
      page * ADMIN_QUIZZES_PER_PAGE,
    ),
    resultCount: rows.length,
    page,
    totalPages,
    counts: countAdminQuizzes(projects, filters),
  };
};
