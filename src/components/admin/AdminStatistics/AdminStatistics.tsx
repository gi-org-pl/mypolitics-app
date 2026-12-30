import { useLingui } from "@lingui/react/macro";

import { AdminLoadError } from "@/components/admin/AdminLoadError/AdminLoadError";
import { AdminPills } from "@/components/admin/AdminPills/AdminPills";
import { AdminStatisticsSkeleton } from "@/components/admin/AdminStatisticsSkeleton/AdminStatisticsSkeleton";
import { DailySolvesChart } from "@/components/admin/DailySolvesChart/DailySolvesChart";
import { SolveCountTiles } from "@/components/admin/SolveCountTiles/SolveCountTiles";
import { STATISTICS_TYPE_OPTIONS } from "@/constants/admin-statistics";

import { AdminSolveRanking } from "./AdminSolveRanking/AdminSolveRanking";
import type { AdminStatisticsProps } from "./AdminStatistics.types";

// How much the quizzes are solved: ever and lately, day by day, and which of
// them the most. The type narrows all of it.
export const AdminStatistics = ({
  state,
  type,
  onTypeChange,
  onRetry,
}: AdminStatisticsProps) => {
  const { t, i18n } = useLingui();

  if (state.kind === "failed") return <AdminLoadError onRetry={onRetry} />;

  return (
    <div className="flex flex-col gap-3 text-gi-primary md:gap-4">
      <AdminPills
        label={t`Typ`}
        pills={STATISTICS_TYPE_OPTIONS.map(({ value, label }) => ({
          value,
          label: i18n._(label),
        }))}
        value={type}
        onChange={onTypeChange}
      />
      {state.kind === "loading" ? (
        <AdminStatisticsSkeleton />
      ) : (
        <div className="flex flex-col gap-2 md:gap-3">
          <SolveCountTiles counts={state.statistics.counts} />
          <DailySolvesChart solves={state.statistics.daily} />
          {state.statistics.ranking.length > 0 && (
            <AdminSolveRanking ranking={state.statistics.ranking} />
          )}
        </div>
      )}
    </div>
  );
};
