import type { Ref } from "react";

import { HorizontalBarChartRows } from "@/components/results/HorizontalBarChartRows/HorizontalBarChartRows";
import type { ResultEntry } from "@/types/results";

interface RankingToyProps {
  rows: ResultEntry[];
  category?: string;
  pickedId: string; // the row that is read about
  isCut: boolean; // the ranking has more rows than these
  isApart: boolean; // the last row stands lower than under the one before it
  listRef: Ref<HTMLOListElement>;
}

// The rows of the ranking card on the stage of its scene, under the name of
// their category when the ranking is counted by categories. A last row that
// skips the places before it stands apart from the others; the list has the
// room for that all the time, so that it keeps its height.
export const RankingToy = ({
  rows,
  category,
  pickedId,
  isCut,
  isApart,
  listRef,
}: RankingToyProps) => (
  <div className="mx-auto flex w-full max-w-md min-w-0 flex-col gap-3">
    {category && (
      <p className="text-sm leading-5 wrap-break-word text-gi-primary">
        {category}
      </p>
    )}
    <ol
      ref={listRef}
      data-apart={isApart || undefined}
      className={`relative flex min-w-0 flex-col gap-3 md:gap-4 ${isApart ? "[&>li:last-child]:mt-4" : isCut ? "pb-4" : ""}`}
    >
      <HorizontalBarChartRows
        ranking={rows}
        pickedId={pickedId}
        hasDetails={false}
      />
    </ol>
  </div>
);
