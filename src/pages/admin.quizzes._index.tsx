import type { MetaArgs } from "react-router";

import { AdminQuizList } from "@/components/admin/AdminQuizList/AdminQuizList";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";
import { useAdminRefusal } from "@/utils/admin/access/useAdminRefusal";
import { useAdminQuizQuery } from "@/utils/admin/quizzes/useAdminQuizQuery";
import { useAdminSurveys } from "@/utils/admin/quizzes/useAdminSurveys";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: ADMIN_HEAD, path: PATHS.adminQuizzes(), noIndex: true },
    matches,
  );

// The quizzes of the panel at /admin/quizzes: the filter (?status=) and the
// search (?q=) live in the address, so going back keeps them. The list is
// read once per visit.
export default function AdminQuizzesRoute() {
  const { filter, search, setFilter, setSearch } = useAdminQuizQuery();
  const { outcome, retry } = useAdminSurveys();

  useAdminRefusal(outcome && toAdminRefusal(outcome.kind));

  return (
    <AdminQuizList
      outcome={outcome}
      filter={filter}
      search={search}
      onFilterChange={setFilter}
      onSearchChange={setSearch}
      onRetry={retry}
    />
  );
}
