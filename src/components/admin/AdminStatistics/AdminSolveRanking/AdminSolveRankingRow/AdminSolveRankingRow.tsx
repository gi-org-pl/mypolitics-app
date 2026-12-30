import { useLingui } from "@lingui/react/macro";

import { AdminQuizTitle } from "@/components/admin/AdminQuizTitle/AdminQuizTitle";

import type { AdminSolveRankingRowProps } from "./AdminSolveRankingRow.types";

// A quiz of the ranking; its title opens it and covers the row.
export const AdminSolveRankingRow = ({
  quiz: { front, solves },
  highest,
}: AdminSolveRankingRowProps) => {
  const { i18n } = useLingui();

  return (
    <li className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-xl p-2 text-[13px] leading-4.5 text-gi-dark-gray transition-colors hover:bg-white has-[[data-my-quiz-action]:focus-visible]:outline-2 has-[[data-my-quiz-action]:focus-visible]:-outline-offset-2 has-[[data-my-quiz-action]:focus-visible]:outline-gi-primary has-[[data-my-quiz-action]:focus-visible]:outline-solid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_4rem]">
      <AdminQuizTitle quiz={front} />
      <span className="text-right text-sm leading-5 font-bold text-gi-primary tabular-nums md:order-3">
        {i18n.number(solves)}
      </span>
      <span
        aria-hidden="true"
        className="col-span-2 flex h-2 md:order-2 md:col-span-1"
      >
        <span
          data-count={solves}
          className="min-w-0.5 rounded-r-[4px] bg-mp-blue forced-colors:bg-[CanvasText]"
          style={{ width: `${(solves / highest) * 100}%` }}
        />
      </span>
    </li>
  );
};
