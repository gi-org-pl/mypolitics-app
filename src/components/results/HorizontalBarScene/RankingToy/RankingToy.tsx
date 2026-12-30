import type { Ref } from "react";

import { HorizontalBarChartRows } from "@/components/results/HorizontalBarChartRows/HorizontalBarChartRows";
import type { ResultEntry } from "@/types/results";

interface RankingToyProps {
  rows: ResultEntry[];
  category?: string;
  pickedId: string; // the row that is read about
  listRef: Ref<HTMLOListElement>;
}

// The rows of the ranking card on the stage of its scene, under the name of
// their category when the ranking is counted by categories.
export const RankingToy = ({
  rows,
  category,
  pickedId,
  listRef,
}: RankingToyProps) => (
  <div className="mx-auto flex w-full max-w-md min-w-0 flex-col gap-3">
    {category && (
      <p className="text-sm leading-5 wrap-break-word text-gi-primary">
        {category}
      </p>
    )}
    <ol ref={listRef} className="relative flex min-w-0 flex-col gap-3 md:gap-4">
      <HorizontalBarChartRows
        ranking={rows}
        pickedId={pickedId}
        hasDetails={false}
      />
    </ol>
  </div>
);
