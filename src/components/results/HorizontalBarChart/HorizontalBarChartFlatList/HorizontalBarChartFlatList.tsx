import { useLingui } from "@lingui/react/macro";
import { HorizontalBarChartRows } from "@/components/results/HorizontalBarChartRows/HorizontalBarChartRows";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { ModuleFootControl } from "@/components/shared/ModuleFootControl/ModuleFootControl";
import type { RankedComparison } from "@/types/results";
import type { RankedEntry } from "../../RankedRow/RankedRow.types";
import { useFoldedRanking } from "./utils/useFoldedRanking";

interface HorizontalBarChartFlatListProps {
  ranking: RankedEntry[];
  visibleRows?: number;
  comparison?: RankedComparison;
  comparisons?: RankedComparison[];
}

export const HorizontalBarChartFlatList = ({
  ranking,
  visibleRows,
  comparison,
  comparisons,
}: HorizontalBarChartFlatListProps) => {
  const { t } = useLingui();
  const { rows, hasFold, isFolded, controlRef, toggle } = useFoldedRanking(
    ranking,
    visibleRows,
  );

  return (
    <div className="flex flex-col gap-4">
      <AnimatedHeight>
        <ol className="relative flex flex-col gap-2">
          <HorizontalBarChartRows
            ranking={rows}
            comparison={comparison}
            comparisons={comparisons}
          />
        </ol>
      </AnimatedHeight>
      {hasFold && (
        <div className="-mx-4 -mb-4 flex">
          <ModuleFootControl
            ref={controlRef}
            label={isFolded ? t`Pokaż wszystkie` : t`Pokaż mniej`}
            isExpanded={!isFolded}
            isQuiet={isFolded}
            onClick={toggle}
          />
        </div>
      )}
    </div>
  );
};
