import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";
import type { MetaArgs } from "react-router";

import { AdminQuizList } from "@/components/admin/AdminQuizList/AdminQuizList";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";
import { useAdminRefusal } from "@/utils/admin/access/useAdminRefusal";
import { useAdminQuizFilters } from "@/utils/admin/quiz-list/quiz-address/useAdminQuizFilters";
import { toAdminQuizListing } from "@/utils/admin/quiz-list/toAdminQuizListing";
import { useAdminQuizProjects } from "@/utils/admin/quiz-list/useAdminQuizProjects";
import { useAdminQuizSenders } from "@/utils/admin/quiz-list/useAdminQuizSenders";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: ADMIN_HEAD, path: PATHS.adminQuizzes(), noIndex: true },
    matches,
  );

// The quizzes of the panel at /admin/quizzes, narrowed and ordered as the
// address says. They are read once and the app does the rest, as the API
// filters by the status, one tag and the title only and cannot order them.
// A reading the API refuses (the session ended, the role was taken away)
// goes to the guard of the panel; what it keeps from a reviewer - the
// solves, who sent a quiz - is left out of the list.
export default function AdminQuizzesRoute() {
  const { i18n } = useLingui();
  const { filters, changeFilters } = useAdminQuizFilters();
  const { outcome, retry } = useAdminQuizProjects(i18n.locale);
  const read = outcome?.kind === "listed" ? outcome : undefined;
  const listing = useMemo(
    () => read && toAdminQuizListing(read.projects, filters, i18n.locale),
    [read, filters, i18n.locale],
  );
  const { names, isRefused } = useAdminQuizSenders(
    listing?.rows.flatMap(({ front }) => front.ownerAccountId ?? []) ?? [],
  );
  const hasCards = read?.hasCards ?? true;
  const hasSenders = names.size > 0 || (hasCards && !isRefused);

  useAdminRefusal(outcome && toAdminRefusal(outcome.kind));

  return (
    <AdminQuizList
      status={!outcome ? "loading" : read ? "ready" : "failed"}
      listing={listing}
      hasCards={hasCards}
      senders={hasSenders ? names : undefined}
      filters={filters}
      onChange={changeFilters}
      onRetry={retry}
    />
  );
}
