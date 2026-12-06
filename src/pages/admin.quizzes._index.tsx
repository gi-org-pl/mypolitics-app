import { type MetaArgs, useSearchParams } from "react-router";

import { AdminQuizList } from "@/components/admin/AdminQuizList/AdminQuizList";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { toAdminQuizFilter } from "@/utils/admin/quizzes/toAdminQuizFilter";
import { toAdminQuizParams } from "@/utils/admin/quizzes/toAdminQuizParams";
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
  const [params, setParams] = useSearchParams();
  const filter = toAdminQuizFilter(params.get("status"));
  const search = params.get("q") ?? "";
  const { outcome, retry } = useAdminSurveys();

  return (
    <AdminQuizList
      outcome={outcome}
      filter={filter}
      search={search}
      onFilterChange={(next) => setParams(toAdminQuizParams(next, search))}
      onSearchChange={(next) =>
        setParams(toAdminQuizParams(filter, next), { replace: true })
      }
      onRetry={retry}
    />
  );
}
