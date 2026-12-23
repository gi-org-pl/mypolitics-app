import type { Ref } from "react";

import { HorizontalBarChartRows } from "@/components/results/HorizontalBarChartRows/HorizontalBarChartRows";
import type { ResultEntry } from "@/types/results";
import { getPaceStyle } from "@/utils/module-scene/getPaceStyle";

// The rows change places slowly enough to meet the points thrown at them.
const OVERTAKE_MS = 600;

interface RaceToyProps {
  ranking: ResultEntry[];
  category?: string;
  listRef: Ref<HTMLOListElement>;
}

// The rows of the ranking card on the stage of its scene, under the name of
// their category when the ranking is counted by categories.
export const RaceToy = ({ ranking, category, listRef }: RaceToyProps) => (
  <div className="flex min-w-0 grow flex-col justify-center gap-3">
    {category && (
      <p className="truncate text-sm leading-5 text-gi-primary">{category}</p>
    )}
    <ol
      ref={listRef}
      className="relative flex min-w-0 flex-col gap-2 md:gap-3"
      style={getPaceStyle(OVERTAKE_MS)}
    >
      <HorizontalBarChartRows ranking={ranking} hasDetails={false} />
    </ol>
  </div>
);
