import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SOLVE_DAYS } from "@/constants/admin-statistics";

import type { AdminSolveRankingProps } from "./AdminSolveRanking.types";
import { AdminSolveRankingRow } from "./AdminSolveRankingRow/AdminSolveRankingRow";

// The quizzes solved the most in the days of the chart, each with a bar as
// long as its part of the first one.
export const AdminSolveRanking = ({ ranking }: AdminSolveRankingProps) => {
  const { t } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-2 rounded-[20px] bg-gi-ash p-4 md:p-5"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={headingId} className="text-lg leading-6 font-bold">
          {t`Najczęściej rozwiązywane`}
        </h2>
        <p className="text-sm leading-5 whitespace-nowrap text-gi-dark-gray">
          {t`${SOLVE_DAYS} dni`}
        </p>
      </div>
      <ol className="-mx-2 -mb-2 flex flex-col">
        {ranking.map((quiz) => (
          <AdminSolveRankingRow
            key={quiz.project.key}
            quiz={quiz}
            highest={ranking[0].solves}
          />
        ))}
      </ol>
    </section>
  );
};
