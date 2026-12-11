import { useLingui } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import { AdminQuizList } from "@/components/admin/AdminQuizList/AdminQuizList";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";
import { useAdminRefusal } from "@/utils/admin/access/useAdminRefusal";
import { useAdminQuizQuery } from "@/utils/admin/quizzes/useAdminQuizQuery";
import { useReviewQueue } from "@/utils/admin/quizzes/useReviewQueue";
import { useWaitingQuizCount } from "@/utils/admin/quizzes/useWaitingQuizCount";
import { useLastListPage } from "@/utils/admin/useLastListPage";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: ADMIN_HEAD, path: PATHS.adminQuizzes(), noIndex: true },
    matches,
  );

// The quizzes of the panel at /admin/quizzes: the filter (?status=), the
// topic (?temat=), the search (?q=) and the page (?page=) live in the
// address, so going back keeps them; a page past the last one moves to the
// last. The review queue of the API filters by status, topic and title and
// pages, and the tab of what waits counts it. A reading the API refuses (the
// session ended, the role was taken away) goes to the guard of the panel.
export default function AdminQuizzesRoute() {
  const { i18n } = useLingui();
  const { filters, setFilter, setTag, setSearch, setPage, replacePage } =
    useAdminQuizQuery();
  const { outcome, isUpdating, retry } = useReviewQueue(
    {
      filter: filters.filter,
      tag: filters.tag,
      search: filters.search,
      page: filters.page,
    },
    i18n.locale,
  );
  const waitingCount = useWaitingQuizCount({
    filter: filters.filter,
    tag: filters.tag,
    search: filters.search,
    outcome,
    isUpdating,
  });

  useLastListPage(outcome, filters.page, replacePage);

  useAdminRefusal(outcome && toAdminRefusal(outcome.kind));

  return (
    <AdminQuizList
      outcome={outcome}
      isUpdating={isUpdating}
      filter={filters.filter}
      tag={filters.tag}
      search={filters.search}
      waitingCount={waitingCount}
      onFilterChange={setFilter}
      onTagChange={setTag}
      onSearchChange={setSearch}
      onPageChange={setPage}
      onRetry={retry}
    />
  );
}
