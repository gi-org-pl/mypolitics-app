import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";
import { toSingleLine } from "@/utils/text/toSingleLine";
import type { HorizontalBarChartProps } from "./HorizontalBarChart.types";
import { HorizontalBarChartCategories } from "./HorizontalBarChartCategories/HorizontalBarChartCategories";
import { HorizontalBarChartEmpty } from "./HorizontalBarChartEmpty/HorizontalBarChartEmpty";
import { HorizontalBarChartFlatList } from "./HorizontalBarChartFlatList/HorizontalBarChartFlatList";

export const HorizontalBarChart = ({
  title,
  entries,
  categories,
  visibleRows,
  emptyLabel,
  comparison,
  comparisons,
  onStatsClick,
  onInfoClick,
}: HorizontalBarChartProps) => {
  const isGrouped = Array.isArray(categories);
  const ranking = isGrouped ? [] : sortRankedEntries(entries);
  const emptyText = toSingleLine(emptyLabel);

  return (
    <ModuleWrapper
      title={title}
      onStatsClick={onStatsClick}
      onInfoClick={onInfoClick}
    >
      {isGrouped ? (
        categories.length > 0 && (
          <HorizontalBarChartCategories
            categories={categories}
            comparison={comparison}
            comparisons={comparisons}
          />
        )
      ) : ranking.length > 0 ? (
        <HorizontalBarChartFlatList
          ranking={ranking}
          visibleRows={visibleRows}
          comparison={comparison}
          comparisons={comparisons}
        />
      ) : (
        emptyText !== "" && <HorizontalBarChartEmpty text={emptyText} />
      )}
    </ModuleWrapper>
  );
};
