import { useLingui } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import { AdminStatistics } from "@/components/admin/AdminStatistics/AdminStatistics";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";
import { useAdminRefusal } from "@/utils/admin/access/useAdminRefusal";
import { useAdminQuizProjects } from "@/utils/admin/quiz-list/useAdminQuizProjects";
import { toStatisticsState } from "@/utils/admin/statistics/toStatisticsState";
import { useDailySolves } from "@/utils/admin/statistics/useDailySolves";
import { useStatisticsType } from "@/utils/admin/statistics/useStatisticsType";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: ADMIN_HEAD, path: PATHS.adminStatistics, noIndex: true },
    matches,
  );

// The statistics of the panel at /admin/statistics; the type they are
// narrowed to (?type=) lives in the address. The numbers come from the
// public statistics of the API, the names of the quizzes from the panel's
// own list. A reading the API refuses goes to the guard of the panel.
export default function AdminStatisticsRoute() {
  const { i18n } = useLingui();
  const { type, setType } = useStatisticsType();
  const solves = useDailySolves();
  const quizzes = useAdminQuizProjects(i18n.locale);

  useAdminRefusal(quizzes.outcome && toAdminRefusal(quizzes.outcome.kind));

  return (
    <AdminStatistics
      state={toStatisticsState(solves.outcome, quizzes.outcome, type)}
      type={type}
      onTypeChange={setType}
      onRetry={() => {
        solves.retry();
        quizzes.retry();
      }}
    />
  );
}
