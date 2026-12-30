import { useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";

import { sumCounts } from "@/utils/admin/statistics/sumCounts";

import { DailySolvesBars } from "./DailySolvesBars/DailySolvesBars";
import type { DailySolvesChartProps } from "./DailySolvesChart.types";
import { getSolveDay } from "./utils/getSolveDay";

// The solves of each of the last days as bars. The line beside the heading
// has their sum, or the day that is pointed at.
export const DailySolvesChart = ({
  solves: { to, counts },
}: DailySolvesChartProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();
  const [pointed, setPointed] = useState<number>();
  const days = counts.length;
  const toDay = (index: number) =>
    i18n.date(getSolveDay(to, index, days), { day: "numeric", month: "short" });

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-4 rounded-[20px] bg-gi-ash p-4 md:p-5"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={headingId} className="text-lg leading-6 font-bold">
          {t`Dzień po dniu`}
        </h2>
        <p className="text-sm leading-5 whitespace-nowrap text-gi-dark-gray tabular-nums">
          {pointed === undefined ? t`${days} dni` : toDay(pointed)}{" "}
          <span className="font-bold text-gi-primary">
            {i18n.number(
              pointed === undefined ? sumCounts(counts) : counts[pointed],
            )}
          </span>
        </p>
      </div>
      <DailySolvesBars
        counts={counts}
        pointed={pointed}
        toDay={toDay}
        onPoint={setPointed}
      />
    </section>
  );
};
