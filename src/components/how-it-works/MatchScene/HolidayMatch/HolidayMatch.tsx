import { HorizontalBarChartRows } from "@/components/results/HorizontalBarChartRows/HorizontalBarChartRows";
import { ResultsHeader } from "@/components/results/ResultsHeader/ResultsHeader";
import { getTopEntry } from "@/utils/result-modules/leader/getTopEntry";

import type { HolidayMatchProps } from "./HolidayMatch.types";

// The header and the ranking of a real result, for the example quiz. The
// header is a block of its own, apart from the bars and from the stage.
export const HolidayMatch = ({ ranking }: HolidayMatchProps) => {
  const top = getTopEntry(ranking);

  return (
    <div className="flex w-full flex-col gap-6">
      <ResultsHeader
        orientation={top?.orientation}
        confidence={top?.value}
        headingLevel={3}
        surface="white"
      />
      <ol className="relative flex flex-col gap-4">
        <HorizontalBarChartRows ranking={ranking} hasDetails={false} />
      </ol>
    </div>
  );
};
