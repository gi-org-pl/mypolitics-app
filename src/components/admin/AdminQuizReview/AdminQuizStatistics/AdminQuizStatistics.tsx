import { Trans } from "@lingui/react/macro";

import { AdminLoadError } from "@/components/admin/AdminLoadError/AdminLoadError";
import { AdminStatisticsSkeleton } from "@/components/admin/AdminStatisticsSkeleton/AdminStatisticsSkeleton";
import { DailySolvesChart } from "@/components/admin/DailySolvesChart/DailySolvesChart";
import { SolveCountTiles } from "@/components/admin/SolveCountTiles/SolveCountTiles";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import type { AdminQuizStatisticsProps } from "./AdminQuizStatistics.types";

// How much the quiz is solved, all its versions together: ever and lately,
// and day by day. A quiz nobody solved yet says only that.
export const AdminQuizStatistics = ({
  state,
  onRetry,
}: AdminQuizStatisticsProps) => {
  if (state.kind === "loading") return <AdminStatisticsSkeleton />;

  if (state.kind === "failed") return <AdminLoadError onRetry={onRetry} />;

  const { counts, daily } = state.statistics;

  if (counts.total === 0 && daily.counts.every((count) => count === 0))
    return (
      <p className={`${NOTICE_CARD_CLASS_NAME} font-bold`}>
        <Trans>Brak rozwiązań</Trans>
      </p>
    );

  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <SolveCountTiles counts={counts} />
      <DailySolvesChart solves={daily} />
    </div>
  );
};
